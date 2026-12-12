# Architecture

Browser UI (React/Vite) → FastAPI REST API → SQLAlchemy database + Cloudflare Workers AI REST endpoint.

Images are validated by MIME and size, decoded and resized with Pillow, base64 encoded and sent only from the backend to Cloudflare. Text PDFs are extracted locally using PyMuPDF before text is sent for explanation. User analysis ownership is enforced by authenticated user ID or guest session ID. Image retention is opt-in.

## AI model

Default: `@cf/meta/llama-3.2-11b-vision-instruct`. Cloudflare's model page documents visual recognition, image reasoning, captioning and image Q&A. The app uses its prompt + image request shape and validates the returned text. Change the model through `CLOUDFLARE_AI_MODEL` only after checking the model-specific input schema.
