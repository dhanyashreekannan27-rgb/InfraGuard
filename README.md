\# InfraGuard - Docker Microservices with PostgreSQL



\## Project Overview



InfraGuard is a microservices project built using Node.js, Express.js, Docker and PostgreSQL.



It contains three services:



1\. \*\*Web:\*\* Displays inspirational quotes and allows users to add new quotes.

2\. \*\*Quotes API:\*\* Retrieves and stores quotes.

3\. \*\*PostgreSQL:\*\* Stores quotes permanently.



\## Architecture



Browser

&#x20;  |

&#x20;  v

Web Service (Port 3000)

&#x20;  |

&#x20;  v

Quotes API (Port 5000)

&#x20;  |

&#x20;  v

PostgreSQL Database (Port 5432)

&#x20;  |

&#x20;  v

Docker Named Volume



\## Technologies Used



\- Node.js

\- Express.js

\- PostgreSQL

\- Docker

\- Docker Compose

\- HTML, CSS and JavaScript

\- Git and GitHub



\## Features



\- Displays random inspirational quotes.

\- Allows users to add their own quotes.

\- Stores quotes in PostgreSQL.

\- Automatically inserts default quotes when the database is empty.

\- Database healthcheck.

\- Docker named volume for persistent storage.

\- Environment variables for database configuration.



\## Environment Configuration



Create a `.env` file in the project root.



DB\_NAME=quotesdb

DB\_USER=quotesuser

DB\_PASSWORD=your\_secure\_password



The `.env` file is excluded from Git. Use `.env.example` as a template.



\## Docker Commands



Build and start all services:



```bash

docker compose up --build

```



Start in background:



```bash

docker compose up -d

```



Check services:



```bash

docker compose ps

```



View logs:



```bash

docker compose logs

```



Stop services:



```bash

docker compose down

```



\## Application URLs



\- Web: http://localhost:3000

\- Quotes API: http://localhost:5000/quote

\- Health Check: http://localhost:5000/health



\## API Endpoints



\- GET /quote - Retrieves a random quote.

\- POST /quote - Adds a new quote.

\- GET /health - Checks API and database connectivity.



\## Testing



\- All three services started successfully.

\- PostgreSQL healthcheck passed.

\- Custom quote added successfully.

\- Database persistence verified after restarting containers.

\- All services verified using Docker Compose.



\## Learning Outcomes



\- Understanding microservices architecture.

\- Using Docker Compose.

\- Integrating PostgreSQL with Node.js.

\- Creating REST API endpoints.

\- Configuring environment variables.

\- Implementing database healthchecks.

\- Understanding Docker volumes and data persistence.

\- Managing projects using Git and GitHub.

