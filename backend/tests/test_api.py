from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health():
    r=client.get('/api/health'); assert r.status_code==200 and r.json()['status']=='ok'
def test_capabilities():
    r=client.get('/api/capabilities'); assert r.status_code==200 and r.json()['provider']=='Cloudflare Workers AI'
def test_signup_login_and_settings():
    import uuid
    email=f"test-{uuid.uuid4().hex[:10]}@example.com"
    r=client.post('/api/auth/signup',json={'email':email,'password':'StrongPass123'}); assert r.status_code==200
    token=r.json()['token']; h={'Authorization':f'Bearer {token}'}
    assert client.get('/api/auth/me',headers=h).status_code==200
    assert client.get('/api/settings',headers=h).status_code==200
    assert client.put('/api/settings',headers=h,json={'language':'Urdu','mode':'Very Simple','theme':'dark','store_images':False}).status_code==200
def test_image_validation():
    r=client.post('/api/analyze/image',files={'file':('test.txt',b'not image','text/plain')},data={'guest_id':'test-guest'}); assert r.status_code==415

def test_image_normalization():
    from io import BytesIO
    from PIL import Image
    from app.services.documents import normalize_image
    source=BytesIO(); Image.new('RGB',(2400,1200),'white').save(source,format='PNG')
    output,mime=normalize_image(source.getvalue())
    normalized=Image.open(BytesIO(output))
    assert mime=='image/jpeg' and max(normalized.size)<=1600

def test_cloudflare_vision_payload_shape(monkeypatch):
    import asyncio, base64
    from unittest.mock import AsyncMock
    from app.ai.cloudflare_provider import CloudflareProvider
    provider=CloudflareProvider(); mocked=AsyncMock(return_value='A useful result')
    monkeypatch.setattr(provider,'_request',mocked)
    result=asyncio.run(provider.analyze_image(b'fake-image-bytes','image/jpeg','Describe it','Normal','English'))
    payload=mocked.await_args.args[0]
    assert result=='A useful result'
    assert payload['image'].startswith('data:image/jpeg;base64,')
    assert base64.b64decode(payload['image'].split(',',1)[1])==b'fake-image-bytes'
    assert 'Describe it' in payload['prompt']
