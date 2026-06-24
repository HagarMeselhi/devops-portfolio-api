# DevOps Portfolio API

![CI](https://github.com/HagarMeselhi/devops-portfolio-api/actions/workflows/ci.yml/badge.svg)

A simple Node.js API created as part of my DevOps / Cloud / Platform Engineering portfolio.

## What this project demonstrates

- Building a basic backend API
- Writing automated tests
- Creating a Dockerfile
- Running the app with Docker Compose
- Creating a GitHub Actions CI pipeline
- Building and publishing a Docker image to GitHub Container Registry

## Tech Stack

- Node.js
- Express
- Docker
- Docker Compose
- GitHub Actions
- GitHub Container Registry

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

## Docker Image

The CI pipeline publishes the Docker image to GitHub Container Registry:

ghcr.io/hagarmeselhi/devops-portfolio-api:latest

To pull and run the image:

docker pull ghcr.io/hagarmeselhi/devops-portfolio-api:latest

docker run -p 3000:3000 ghcr.io/hagarmeselhi/devops-portfolio-api:latest

## CI/CD

The GitHub Actions workflow runs automatically on every push and pull request.

It performs:

1. Checkout repository
2. Setup Node.js
3. Install dependencies
4. Run tests
5. Build Docker image
6. Publish Docker image to GHCR on main branch push

## Author

Hagar Meselhi
