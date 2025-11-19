# Full-Stack Product Catalog (React + Node) — CI/CD Demo
This repo contains a full-stack product catalog demo:
- Frontend: React (served with nginx)
- Backend: Node.js + Express
- CI/CD: GitHub → Jenkins → Docker Hub
- Or run locally with docker-compose

## Run with docker-compose
1. Build and start:
   ```
   docker-compose up --build
   ```
2. Frontend available at http://localhost:3000
   Backend API available at http://localhost:4000/api/products

## Jenkins pipeline
- Configure credentials in Jenkins:
  - ID: dockerhub-username (username)
  - ID: dockerhub-password (password or token)
- Create a Pipeline job pointing to this repo. Add GitHub webhook:
  `http://<jenkins-host>:8080/github-webhook/`

## Notes
- The backend uses an in-memory store (for demo). For production, attach a database.
- Replace Docker Hub repo names in Jenkinsfile with your namespace if needed.
