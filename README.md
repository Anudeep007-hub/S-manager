# SubTracker

A modern subscription management platform built with Node.js, Express, MongoDB, and ReactJS. SubTracker helps users track, manage, and analyze their recurring expenses with a secure and scalable backend API.

## Features
- User authentication (JWT)
- Subscription CRUD operations
- User management
- Analytics and upcoming renewal notifications
- API documentation via Swagger UI
- Dockerized for easy deployment
- Ready for cloud deployment (AWS ECS, Jenkins CI/CD)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB
- Docker (optional, for containerized deployment)

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Anudeep007-hub/S-manager.git
   cd S-manager/SubTracker
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Create `.env.development.local` and/or `.env.production.local` at the project root.
   - Example:
     ```env
     PORT=3000
     MONGODB_URI=mongodb://localhost:27017/subtracker
     JWT_SECRET=your_jwt_secret
     ```

### Running Locally
```bash
npm start
```
Or with Docker:
```bash
docker build -t subtracker-app .
docker run --env-file .env.development.local -p 3000:3000 subtracker-app
```

### API Documentation
- Swagger UI available at: `http://localhost:3000/api/docs`

## Project Structure
```
SubTracker/
├── controllers/
├── database/
├── middlewares/
├── models/
├── routes/
├── config/
├── Dockerfile
├── Jenkinsfile
├── server.js
├── swagger.js
├── openapi.json
├── README.md
```

## Deployment
- Containerized with Docker
- CI/CD pipeline with Jenkins
- Cloud deployment ready for AWS ECS

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
[MIT](LICENSE)

## Author
- [Anudeep007-hub](https://github.com/Anudeep007-hub)
