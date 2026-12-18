# API Java (Spring Boot) : build Maven puis image d'exécution JRE légère.
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
# Les POM d'abord : les dépendances restent en cache tant qu'ils ne changent pas.
COPY pom.xml .
COPY domain/pom.xml domain/
COPY adapters/pom.xml adapters/
RUN mvn -B -q dependency:go-offline || true
COPY domain/src domain/src
COPY adapters/src adapters/src
RUN mvn -B -DskipTests package

FROM eclipse-temurin:17-jre
WORKDIR /app
RUN useradd --system --uid 1001 tchakan
COPY --from=build /app/adapters/target/tchakan-backend.jar app.jar
USER tchakan
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
