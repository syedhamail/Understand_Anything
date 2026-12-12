
import asyncio
import base64
import httpx

from app.core.config import settings
from app.ai.prompts import SYSTEM_PROMPT, mode_instruction


class AIConfigurationError(Exception):
    pass


class CloudflareAIError(Exception):
    def __init__(self, message: str, status: int = 502):
        self.status = status
        super().__init__(message)


class CloudflareProvider:

    def __init__(self):
        self.account_id = settings.cloudflare_account_id
        self.token = settings.cloudflare_api_token
        self.model = settings.cloudflare_ai_model

    async def _request(self, payload: dict):

        if not self.account_id or not self.token:
            raise AIConfigurationError(
                "Cloudflare AI is not configured. "
                "Add CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN "
                "to backend/.env."
            )

        url = (
            f"https://api.cloudflare.com/client/v4/accounts/"
            f"{self.account_id}/ai/run/{self.model}"
        )

        headers = {
            "Authorization": f"Bearer {self.token}",
            "Content-Type": "application/json"
        }

        async with httpx.AsyncClient(
            timeout=httpx.Timeout(90.0, connect=15.0)
        ) as client:

            for attempt in range(3):

                try:
                    response = await client.post(
                        url,
                        headers=headers,
                        json=payload
                    )

                    if response.status_code in (
                        408, 429, 500, 502, 503, 504
                    ) and attempt < 2:

                        await asyncio.sleep(1.5 ** attempt)
                        continue

                    if response.status_code == 401:
                        raise CloudflareAIError(
                            "Cloudflare rejected the API token. "
                            "Check token validity and permissions."
                        )

                    if response.status_code == 403:
                        raise CloudflareAIError(
                            "Cloudflare denied this model request. "
                            "Check model access and account permissions."
                        )

                    if response.status_code == 429:
                        raise CloudflareAIError(
                            "Cloudflare rate limit or free allocation reached. "
                            "Please wait and try again.",
                            429
                        )

                    if response.status_code >= 400:
                        raise CloudflareAIError(
                            f"Cloudflare AI request failed "
                            f"({response.status_code}): {response.text[:500]}"
                        )

                    data = response.json()
                    result = data.get("result", data)

                    text = (
                        result.get("response")
                        or result.get("output")
                        or result.get("text")
                    )

                    if not text and isinstance(
                        result.get("choices"), list
                    ) and result["choices"]:

                        choice = result["choices"][0]

                        text = (
                            choice.get("message", {}).get("content")
                            or choice.get("text")
                        )

                    if not isinstance(text, str) or not text.strip():
                        raise CloudflareAIError(
                            "Cloudflare returned an unexpected response format."
                        )

                    return text.strip()

                except (
                    httpx.TimeoutException,
                    httpx.NetworkError
                ) as exc:

                    if attempt == 2:
                        raise CloudflareAIError(
                            "Could not reach Cloudflare AI. "
                            "Check your internet connection.",
                            503
                        ) from exc

                    await asyncio.sleep(1.5 ** attempt)

    async def analyze_image(
        self,
        image: bytes,
        mime: str,
        question: str,
        mode: str,
        language: str
    ):

        encoded = (
            f"data:{mime};base64,"
            + base64.b64encode(image).decode("ascii")
        )

        prompt = f"""
{SYSTEM_PROMPT}

{mode_instruction(mode)}

Respond in {language}.

FIRST identify the main physical object by its common name.

Do not begin with a generic description of the image.

Explain:
- What the object is
- What it is used for
- How it works
- Its visible parts and features
- How a beginner can use it
- Safety precautions
- What cannot be confirmed from the image

User's additional question:
{question or "What is this thing? Identify it and explain it to a beginner."}
"""

        return await self._request({
            "prompt": prompt,
            "image": encoded,
            "max_tokens": 1200,
            "temperature": 0.2
        })

    async def ask(
        self,
        context: str,
        question: str,
        mode: str,
        language: str
    ):

        prompt = f"""
{SYSTEM_PROMPT}

{mode_instruction(mode)}

Respond in {language}.

Previous object identification and explanation:
{context[:12000]}

User's follow-up question:
{question}
"""

        return await self._request({
            "prompt": prompt,
            "max_tokens": 900,
            "temperature": 0.3
        })
