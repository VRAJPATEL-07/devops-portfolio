# Vraj Patel Portfolio

Production-style personal portfolio for a DevOps & Cloud Engineer.

## Tech Stack

- React.js, Tailwind CSS, Framer Motion, Axios
- Node.js, Express.js
- MongoDB
- Docker, Docker Compose, Nginx reverse proxy
- Deployment ready for Amazon ECR and Amazon EC2

## Features

- Recruiter-focused hero, about, skills, certifications, projects, timeline, achievements, and contact sections
- Contact form that persists to MongoDB
- JWT-protected admin dashboard for viewing and deleting messages
- Production Docker setup with Nginx reverse proxy
- Security controls with Helmet, rate limiting, and validation

## Folder Structure

```text
portfolio/
 ├── frontend/
 ├── backend/
 ├── nginx/
 ├── docker-compose.yml
 ├── README.md
```

## Local Development

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### MongoDB

Run MongoDB locally or start the full stack with Docker Compose.

## Docker

```bash
docker compose up --build
```

- Frontend: http://localhost
- Frontend: http://localhost:8080
- Backend health: http://localhost/api/health

## Environment Variables

Create a backend `.env` file with:

```bash
PORT=5000
MONGODB_URI=mongodb://mongo:27017/portfolio
JWT_SECRET=replace-with-a-strong-secret
ADMIN_EMAIL=admin@vrajpatel.dev
ADMIN_PASSWORD=ChangeMe123!
CLIENT_ORIGIN=http://localhost
```

Create a frontend `.env` file if you want to override the API base URL:

```bash
VITE_API_BASE_URL=/api
```

## Admin Login

The backend seeds the admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD` on startup.

## Deploying to Amazon ECR and EC2

1. Build Docker images locally.
2. Tag the images for your Amazon ECR repository.
3. Push the images to ECR.
4. On EC2, install Docker and Docker Compose.
5. Pull the images from ECR or use `docker compose up --build` on the instance.
6. Update security groups to allow ports 80 and 443.

## Notes

- Replace placeholder GitHub, LinkedIn, and resume assets with the live versions for the final portfolio.
- The resume button points to `frontend/public/Vraj_Patel_Resume.pdf`.# Vraj Patel Portfolio

Production-style personal portfolio for a DevOps & Cloud Engineer.

## Tech Stack

- React.js, Tailwind CSS, Framer Motion, Axios
- Node.js, Express.js
- MongoDB
- Docker, Docker Compose, Nginx reverse proxy
- Deployment ready for Amazon ECR and Amazon EC2

## Features

- Recruiter-focused hero, about, skills, certifications, projects, timeline, achievements, and contact sections
- Contact form that persists to MongoDB
- JWT-protected admin dashboard for viewing and deleting messages
- Production Docker setup with Nginx reverse proxy
- Security controls with Helmet, rate limiting, and validation

## Folder Structure

```text
portfolio/
 ├── frontend/
 ├── backend/
 ├── nginx/
 ├── docker-compose.yml
 ├── README.md
```

## Local Development

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### MongoDB

Run MongoDB locally or start the full stack with Docker Compose.

## Docker

```bash
docker compose up --build
```

- Frontend: http://localhost
- Backend health: http://localhost/api/health

## Environment Variables

Create a backend `.env` file with:

```bash
PORT=5000
MONGODB_URI=mongodb://mongo:27017/portfolio
JWT_SECRET=replace-with-a-strong-secret
ADMIN_EMAIL=admin@vrajpatel.dev
ADMIN_PASSWORD=ChangeMe123!
CLIENT_ORIGIN=http://localhost
```

Create a frontend `.env` file if you want to override the API base URL:

```bash
VITE_API_BASE_URL=/api
```

## Admin Login

The backend seeds the admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD` on startup.

## Deploying to Amazon ECR and EC2

1. Build Docker images locally.
2. Tag the images for your Amazon ECR repository.
3. Push the images to ECR.
4. On EC2, install Docker and Docker Compose.
5. Pull the images from ECR or use `docker compose up --build` on the instance.
6. Update security groups to allow ports 80 and 443.

## Notes

- Replace placeholder GitHub, LinkedIn, and resume assets with the live versions for the final portfolio.
- The resume button points to `frontend/public/Vraj_Patel_Resume.pdf`.