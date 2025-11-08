# EMS - Ready for Render (Scaffold)
This archive contains a minimal, ready-to-deploy Spring Boot backend and a React frontend scaffold.

To deploy backend on Render (free plan):
- Create a new Web Service on Render.
- Connect your GitHub repo (or upload this repo).
- Set **Root Directory** to: `ems-backend/ems-backend`
- Set **Build Command** to: `./mvnw clean install -DskipTests`
- Set **Start Command** to: `java -jar target/*.jar`
- The provided `mvnw` is already executable (it calls system `mvn`). If Render doesn't have `mvn`, replace the Build Command with `mvn clean install -DskipTests`.

To serve frontend from backend:
- Build frontend locally: `cd ems-frontend && npm install && npm run build`
- Copy the `build` folder into backend `src/main/resources/static/` and commit before deploying. Alternatively deploy frontend as a separate Render Web Service with Root Directory `ems-frontend`.

Files of interest:
- `ems-backend/ems-backend/pom.xml`
- `ems-backend/ems-backend/mvnw` (executable)
- `ems-backend/ems-backend/src/main/resources/application.properties` (server.port configured)
