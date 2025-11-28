# build
FROM maven:3.9.8-eclipse-temurin-21 AS builder

WORKDIR /app

COPY pom.xml .

# copy all module poms, this is good for caching
COPY questopix-application/pom.xml ./questopix-application/
COPY questopix-service/pom.xml ./questopix-service/
COPY questopix-service/api-model/pom.xml ./questopix-service/api-model/
COPY questopix-service/game-service/pom.xml ./questopix-service/game-service/
COPY questopix-service/shared/pom.xml ./questopix-service/shared/
COPY questopix-service/user-service/pom.xml ./questopix-service/user-service/

RUN mvn dependency:go-offline

COPY . .
# build
RUN mvn clean package -DskipTests

# run
FROM eclipse-temurin:21-jre-jammy

WORKDIR /app

# Copy the executable JAR from the 'builder' stage
# It's located in the 'questopix-application/target' directory
COPY --from=builder /app/questopix-application/target/questopix-application-1.0-SNAPSHOT.jar app.jar
COPY --from=builder /app/questopix-service/game-service/src/main/resources/uploads/img/default_image.png /app/backend/questopix-service/game-service/src/main/resources/uploads/img/default_image.png
# Expose the port your application runs on
EXPOSE 8081

# Command to run the application
# The active profile will be set via an environment variable in docker-compose
ENTRYPOINT ["java", "-jar", "app.jar"]