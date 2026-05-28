from pathlib import Path
from tempfile import NamedTemporaryFile

from fastapi import FastAPI, File, UploadFile

from enhance import enhance_media

app = FastAPI(title="Soniq AI Audio Worker", version="1.0.0")


@app.get("/health")
def health():
    return {"ok": True, "service": "soniq-python-ai"}


@app.post("/enhance")
async def enhance(file: UploadFile = File(...)):
    suffix = Path(file.filename or "upload.wav").suffix
    with NamedTemporaryFile(delete=False, suffix=suffix) as temp:
        temp.write(await file.read())
        temp_path = Path(temp.name)

    result = enhance_media(temp_path, Path("exports"))
    return result
