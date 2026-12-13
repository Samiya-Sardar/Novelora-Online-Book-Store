# Multi-stage Dockerfile for Novelora Spring Boot API (Java 17, ARM64-ready)
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -B -q -DskipTests package

FROM eclipse-temurin:17-jre
RUN useradd -r -u 1001 appuser
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
USER appuser
EXPOSE 8080

# Tuned for t4g.micro (1 GB RAM + 2 GB swap alongside MySQL 8.4)
ENTRYPOINT ["java", "-Xms128m", "-Xmx320m", "-XX:+UseSerialGC", "-jar", "app.jar"]
