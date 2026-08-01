# Stage 1: Build stage using Maven
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# Copy pom.xml and source code
COPY pom.xml .
COPY src ./src

# Compile and package jar skipping tests for speed
RUN mvn clean package -DskipTests

# Stage 2: Runtime stage using lightweight alpine JRE
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Copy compiled jar from build stage
COPY --from=build /app/target/studenthub-backend-0.0.1-SNAPSHOT.jar app.jar

# Expose backend REST port
EXPOSE 8080

# Environment variables with defaults
ENV DB_HOST=mysql-db
ENV DB_PORT=3306
ENV DB_NAME=studenthub
ENV DB_USER=root
ENV DB_PASSWORD=rootpassword
ENV SPRING_PROFILES_ACTIVE=prod

# Execute jar
ENTRYPOINT ["java", "-jar", "app.jar"]
