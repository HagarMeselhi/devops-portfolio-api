# DevOps Portfolio API

A simple Node.js API created as part of my DevOps / Cloud / Platform Engineering portfolio.

## What this project demonstrates

- Building a basic backend API
- Writing automated tests
- Creating a Dockerfile
- Running the app with Docker Compose
- Creating a GitHub Actions CI pipeline
- Building a Docker image in CI

## Tech Stack

- Node.js
- Express
- Docker
- Docker Compose
- GitHub Actions

## API Endpoints

| Endpoint | Description |
|---|---|
| / | Returns application status |
| /health | Returns health check response |

## Run locally

npm install  
npm test  
npm start  

Application runs on:

http://localhost:3000

Health check:

http://localhost:3000/health

## Run with Docker

docker build -t devops-portfolio-api .  
docker run -p 3000:3000 devops-portfolio-api  

## Run with Docker Compose

docker compose up --build

## CI/CD

The GitHub Actions workflow runs automatically on every push and pull request.

It performs:

1. Checkout repository
2. Setup Node.js
3. Install dependencies
4. Run tests
5. Build Docker image

## Author

Hagar Meselhi
