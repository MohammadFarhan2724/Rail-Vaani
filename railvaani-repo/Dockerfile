FROM python:3.11-slim

WORKDIR /app

COPY backend/ ./backend/
COPY public/ ./public/

RUN mkdir -p /app/data

EXPOSE 8080

ENV PORT=8080
ENV DB_PATH=/app/data/railvaani.db

CMD ["python3", "backend/server.py"]
