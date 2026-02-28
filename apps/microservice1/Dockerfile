FROM eclipse-temurin:17-jdk-alpine AS builder
WORKDIR /app
COPY apps/microservice1/pom.xml .
RUN mvn -B dependency:go-offline -q

COPY apps/microservice1 .
RUN mvn -B package -DskipTests -q

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
