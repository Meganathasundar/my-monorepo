FROM golang:1.23-alpine AS builder
WORKDIR /app
COPY apps/microservice2/ .
RUN go mod download 2>/dev/null || true
RUN go build -o microservice2 .

FROM alpine:latest
RUN apk --no-cache add ca-certificates
WORKDIR /app
COPY --from=builder /app/microservice2 .
EXPOSE 8082
CMD ["./microservice2"]
