
# InfraGuard - Docker Microservices

## Project Overview
InfraGuard is a beginner-friendly microservices project built using Node.js, Express and Docker.

It contains two independent services:

1. quotes-api: Returns random inspirational quotes in JSON format.
2. web: Displays quotes fetched from the Quotes API.

## Architecture

Browser
   |
   v
Web Service (Port 3000)
   |
   v
Docker Network (infraguard)
   |
   v
Quotes API (Port 5000)

## Technologies Used
- Node.js
- Express.js
- Docker
- Docker Bridge Networking
- Git and GitHub
- HTML and CSS

## Environment Variable
QUOTES_URL=http://quotes-api:5000/quote

## Docker Commands

Build images:

docker build -t infraguard-quotes-api ./quotes-api

docker build -t infraguard-web ./web

Create network:

docker network create infraguard

Run API:

docker run -d --name quotes-api --network infraguard -p 5000:5000 infraguard-quotes-api

Run Web:

docker run -d --name infraguard-web --network infraguard -p 3002:3000 -e QUOTES_URL=http://quotes-api:5000/quote infraguard-web

## Testing

Web Application:
http://localhost:3002

API:
http://localhost:5000/quote

Health Check:
http://localhost:5000/health

## Learning Outcomes
- Understanding microservices architecture
- Creating Dockerfiles
- Building Docker images
- Connecting containers through Docker networking
- Using environment variables
- Managing source code with Git and GitHub
