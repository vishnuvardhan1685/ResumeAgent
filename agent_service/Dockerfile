# ─── Stage 1: build dependencies ───────────────────────────────────
FROM python:3.11-slim AS builder

WORKDIR /app

# build tools needed to compile some wheels (e.g. asyncpg, pdfplumber deps)
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    g++ \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# Pre-download the sentence-transformers model so it's baked into the image,
# not fetched from Hugging Face on first request at runtime.
RUN python -c "from sentence_transformers import SentenceTransformer; \
    SentenceTransformer('all-MiniLM-L6-v2')"

# ─── Stage 2: slim runtime image ───────────────────────────────────
FROM python:3.11-slim

WORKDIR /app

# runtime-only system deps (curl for healthcheck; libgomp1 for torch/sentence-transformers)
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    libgomp1 \
    && rm -rf /var/lib/apt/lists/*

# copy installed packages + downloaded models from the builder stage
COPY --from=builder /root/.local /root/.local
COPY --from=builder /root/.cache /root/.cache

ENV PATH=/root/.local/bin:$PATH \
    PYTHONUNBUFFERED=1

COPY . .

EXPOSE 8000

HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=5 \
    CMD curl -f http://localhost:8000/health || exit 1

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
