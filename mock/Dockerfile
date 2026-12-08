FROM python:3.15-slim@sha256:08a4c22c92b79ec821a7ad49768480039ee5b7accac3955228e75366e30abc8e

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
