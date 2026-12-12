FROM python:3.15-slim@sha256:b70a7fb3e60ceaf202ec9643be7d05cfddd334840ec58c54cda64242d743e41d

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
