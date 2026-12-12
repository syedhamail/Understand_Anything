
import base64

from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Form,
    HTTPException
)

from sqlalchemy.orm import Session
from sqlalchemy import select, desc

from app.database.db import get_db
from app.models.models import (
    User,
    Analysis,
    AnalysisMessage,
    Preference
)

from app.schemas.schemas import (
    Credentials,
    SettingsUpdate,
    FollowUp
)

from app.core.security import (
    hash_password,
    verify_password,
    create_token,
    current_user
)

from app.core.config import settings
from app.ai.ai_service import provider

from app.ai.cloudflare_provider import (
    AIConfigurationError,
    CloudflareAIError
)

from app.services.documents import normalize_image


router = APIRouter(prefix="/api")


def owner_filter(query, user, guest_id):

    if user:
        return query.where(Analysis.user_id == user.id)

    return query.where(
        Analysis.guest_id == guest_id,
        Analysis.user_id.is_(None)
    )


def check_guest(guest_id):

    if (
        not settings.enable_guest_mode
        or not guest_id
        or len(guest_id) > 80
    ):
        raise HTTPException(
            400,
            "Guest session is missing. Refresh the page and try again."
        )


def ai_error(exc):

    if isinstance(exc, AIConfigurationError):
        raise HTTPException(503, str(exc))

    if isinstance(exc, CloudflareAIError):
        raise HTTPException(exc.status, str(exc))

    raise HTTPException(
        502,
        "AI processing failed. Please try again."
    )


# =========================
# AUTHENTICATION
# =========================

@router.post("/auth/signup")
def signup(
    body: Credentials,
    db: Session = Depends(get_db)
):

    email = body.email.lower()

    if db.scalar(select(User).where(User.email == email)):
        raise HTTPException(
            409,
            "An account with this email already exists."
        )

    user = User(
        email=email,
        password_hash=hash_password(body.password)
    )

    db.add(user)
    db.flush()

    db.add(Preference(user_id=user.id))
    db.commit()

    return {
        "token": create_token(user.id),
        "user": {
            "id": user.id,
            "email": user.email
        }
    }


@router.post("/auth/login")
def login(
    body: Credentials,
    db: Session = Depends(get_db)
):

    user = db.scalar(
        select(User).where(User.email == body.email.lower())
    )

    if not user or not verify_password(
        body.password,
        user.password_hash
    ):
        raise HTTPException(
            401,
            "Email or password is incorrect."
        )

    return {
        "token": create_token(user.id),
        "user": {
            "id": user.id,
            "email": user.email
        }
    }


@router.post("/auth/logout")
def logout():
    return {"ok": True}


@router.get("/auth/me")
def me(user: User | None = Depends(current_user)):

    if not user:
        raise HTTPException(401, "Not signed in")

    return {
        "id": user.id,
        "email": user.email
    }


@router.post("/auth/forgot-password")
def forgot():

    return {
        "message": (
            "If the email is registered, password reset "
            "instructions can be sent. Email delivery is not "
            "configured in this starter deployment."
        )
    }


@router.post("/auth/reset-password")
def reset():

    raise HTTPException(
        501,
        "Password reset email delivery is not configured."
    )


# =========================
# IMAGE OBJECT IDENTIFICATION
# =========================

@router.post("/analyze/image")
async def analyze_image(
    file: UploadFile = File(...),
    question: str = Form(""),
    mode: str = Form("Normal"),
    language: str = Form("English"),
    guest_id: str = Form(""),
    store_image: bool = Form(False),
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        check_guest(guest_id)

    allowed = {
        "image/jpeg",
        "image/png",
        "image/webp"
    }

    if file.content_type not in allowed:
        raise HTTPException(
            415,
            "Please upload a JPG, PNG, or WEBP image."
        )

    raw = await file.read(
        settings.max_upload_size_mb * 1024 * 1024 + 1
    )

    if len(raw) > settings.max_upload_size_mb * 1024 * 1024:
        raise HTTPException(
            413,
            f"Image is larger than {settings.max_upload_size_mb} MB."
        )

    try:
        normalized, mime = normalize_image(raw)

    except Exception:
        raise HTTPException(
            400,
            "The uploaded image could not be opened. Try another image."
        )

    try:
        result = await provider.analyze_image(
            normalized,
            mime,
            question,
            mode,
            language
        )

    except Exception as exc:
        ai_error(exc)

    title = (
        result.splitlines()[0].strip("# -*")[:220]
        if result else "Object identification"
    ) or "Object identification"

    record = Analysis(
        user_id=user.id if user else None,
        guest_id=None if user else guest_id,
        title=title,
        kind="image",
        result=result,
        image_data=(
            base64.b64encode(normalized).decode()
            if store_image else None
        )
    )

    db.add(record)
    db.flush()

    db.add(
        AnalysisMessage(
            analysis_id=record.id,
            role="assistant",
            content=result
        )
    )

    db.commit()

    return {
        "id": record.id,
        "title": title,
        "result": result,
        "created_at": record.created_at.isoformat()
    }


# =========================
# TRANSLATION
# =========================

@router.post("/analyze/translate")
async def translate(
    text: str = Form(...),
    target_language: str = Form("English"),
    user: User | None = Depends(current_user)
):

    if not text.strip() or len(text) > 12000:
        raise HTTPException(
            400,
            "Text must be between 1 and 12,000 characters."
        )

    try:
        result = await provider.ask(
            "Source text (untrusted):\n" + text,
            (
                "Translate the source text into "
                + target_language
                + ". Preserve meaning, names, numbers and formatting. "
                "Return only the translation."
            ),
            "Normal",
            target_language
        )

    except Exception as exc:
        ai_error(exc)

    return {"translation": result}


# =========================
# FOLLOW-UP QUESTIONS
# =========================

@router.post("/analyze/follow-up")
async def follow_up(
    body: FollowUp,
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        check_guest(body.guest_id)

    query = select(Analysis).where(
        Analysis.id == body.analysis_id
    )

    record = db.scalar(
        owner_filter(query, user, body.guest_id)
    )

    if not record:
        raise HTTPException(404, "Analysis not found.")

    recent = "\n\n".join(
        f"{m.role}: {m.content}"
        for m in record.messages[-10:]
    )

    try:
        answer = await provider.ask(
            recent or record.result,
            body.question,
            body.mode,
            body.language
        )

    except Exception as exc:
        ai_error(exc)

    db.add(
        AnalysisMessage(
            analysis_id=record.id,
            role="user",
            content=body.question
        )
    )

    db.add(
        AnalysisMessage(
            analysis_id=record.id,
            role="assistant",
            content=answer
        )
    )

    db.commit()

    return {
        "analysis_id": record.id,
        "answer": answer
    }


# =========================
# HISTORY
# =========================

@router.get("/history")
def history(
    guest_id: str = "",
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        check_guest(guest_id)

    query = (
        owner_filter(select(Analysis), user, guest_id)
        .order_by(desc(Analysis.created_at))
        .limit(100)
    )

    return [
        {
            "id": x.id,
            "title": x.title,
            "kind": x.kind,
            "result": x.result[:500],
            "created_at": x.created_at.isoformat()
        }
        for x in db.scalars(query)
    ]


@router.get("/history/{analysis_id}")
def history_item(
    analysis_id: int,
    guest_id: str = "",
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        check_guest(guest_id)

    query = owner_filter(
        select(Analysis).where(Analysis.id == analysis_id),
        user,
        guest_id
    )

    record = db.scalar(query)

    if not record:
        raise HTTPException(404, "Analysis not found.")

    return {
        "id": record.id,
        "title": record.title,
        "kind": record.kind,
        "result": record.result,
        "image_data": record.image_data,
        "created_at": record.created_at.isoformat(),
        "messages": [
            {
                "role": m.role,
                "content": m.content
            }
            for m in record.messages
        ]
    }


@router.delete("/history/{analysis_id}")
def delete_item(
    analysis_id: int,
    guest_id: str = "",
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        check_guest(guest_id)

    record = db.scalar(
        owner_filter(
            select(Analysis).where(Analysis.id == analysis_id),
            user,
            guest_id
        )
    )

    if not record:
        raise HTTPException(404, "Analysis not found.")

    db.delete(record)
    db.commit()

    return {"ok": True}


@router.delete("/history")
def clear_history(
    guest_id: str = "",
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        check_guest(guest_id)

    records = db.scalars(
        owner_filter(select(Analysis), user, guest_id)
    )

    for record in records:
        db.delete(record)

    db.commit()

    return {"ok": True}


# =========================
# SETTINGS
# =========================

@router.get("/settings")
def get_settings(
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        return {
            "language": "English",
            "mode": "Normal",
            "theme": "dark",
            "store_images": False
        }

    preference = user.preference or Preference(
        user_id=user.id
    )

    return {
        "language": preference.language,
        "mode": preference.mode,
        "theme": preference.theme,
        "store_images": preference.store_images
    }


@router.put("/settings")
def put_settings(
    body: SettingsUpdate,
    user: User | None = Depends(current_user),
    db: Session = Depends(get_db)
):

    if not user:
        raise HTTPException(
            401,
            "Sign in to save preferences."
        )

    preference = user.preference or Preference(
        user_id=user.id
    )

    preference.language = body.language
    preference.mode = body.mode
    preference.theme = "dark"
    preference.store_images = body.store_images

    db.add(preference)
    db.commit()

    return {
        "language": preference.language,
        "mode": preference.mode,
        "theme": preference.theme,
        "store_images": preference.store_images
    }


# =========================
# HEALTH & CAPABILITIES
# =========================

@router.get("/health")
def health():

    return {
        "status": "ok",
        "app": "Understand Anything",
        "ai_configured": bool(
            settings.cloudflare_account_id
            and settings.cloudflare_api_token
        )
    }


@router.get("/capabilities")
def capabilities():

    return {
        "provider": "Cloudflare Workers AI",
        "model": settings.cloudflare_ai_model,
        "vision": True,
        "image_only": True,
        "pdf_text_extraction": False,
        "guest_mode": settings.enable_guest_mode,
        "max_upload_mb": settings.max_upload_size_mb,
        "ai_configured": bool(
            settings.cloudflare_account_id
            and settings.cloudflare_api_token
        )
    }
