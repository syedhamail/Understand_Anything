
from io import BytesIO

from PIL import Image


def normalize_image(
    data: bytes,
    max_edge: int = 1600
) -> tuple[bytes, str]:

    """
    Normalize uploaded images for Cloudflare Workers AI.

    Supported input formats:
    - JPEG
    - PNG
    - WEBP

    Output:
    - JPEG bytes
    - MIME type: image/jpeg
    """

    image = Image.open(
        BytesIO(data)
    ).convert("RGB")

    image.thumbnail(
        (max_edge, max_edge)
    )

    output = BytesIO()

    image.save(
        output,
        format="JPEG",
        quality=82,
        optimize=True
    )

    return output.getvalue(), "image/jpeg"
