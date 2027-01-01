FROM python:3.15-slim@sha256:0f67aa500f18586fe4e9bb124c4431661e28e5254fddab76027fc8b8fc751b8a

WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir --requirement requirements.txt
COPY saj_local_mock ./saj_local_mock
COPY static ./static
COPY scenarios/hs3-battery.yaml /config/config.yaml

EXPOSE 502 8080
HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
  CMD ["python", "-m", "saj_local_mock", "healthcheck"]
CMD ["python", "-m", "saj_local_mock"]
