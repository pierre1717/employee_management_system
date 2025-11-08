# EMS Backend (Spring Boot)
This is a minimal Spring Boot backend prepared to deploy on Render.

Important Render settings:
- Root Directory: `ems-backend/ems-backend`
- Build Command: `./mvnw clean install -DskipTests`
- Start Command: `java -jar target/*.jar`
- Make sure `application.properties` contains `server.port=${PORT:8080}` (already set)

Notes:
- The included `mvnw` is a simple shim that calls system `mvn`. It is executable.
- If you prefer to use the real Maven Wrapper, add the `.mvn/wrapper` folder and `mvnw` script.
