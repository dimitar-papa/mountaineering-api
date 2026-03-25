# Mountaineering services project

Description

The Mountaineering Expeditions System is a secure backend application for managing mountaineering events and expeditions. It allows users to create, track, search, and analyze expedition data.

The system supports both REST and SOAP services, enabling compatibility with modern applications as well as legacy systems. Authentication and authorization are handled using JWT tokens, ensuring secure access to protected resources.


# Technologies Used
Backend: Node.js, Express.js
Database: JSON file storage
Authentication/Authorization: JWT (JSON Web Tokens), bcrypt
API Documentation: Swagger / OpenAPI
SOAP Services: node-soap (WSDL-based services)
Containerization: Docker


# Getting Started
# Prerequisites
Git
Node.js (v18+)
npm
Docker (optional, for containerization)
Postman or SoapUI (for testing)


# Installation Steps

# Clone the repository:

git clone https://github.com/dimitar-papa/mountaineering-api.git

# Navigate to the project directory:

cd mountaineering-api

Install dependencies:

npm install

# Run the application:

node src/server.js
The application will be available at:
REST API → http://localhost:4000
SOAP API → http://localhost:4001/wsdl


# API Documentation
REST Endpoints
Authentication
    POST /api/auth/register - Register a new user
    POST /api/auth/login - Login and receive JWT token
    POST /api/auth/logout - Logout (token blacklist)
Events
    POST /api/events - Create a new mountaineering event (Authenticated)
    GET /api/events - Get all events (Authenticated)
    GET /api/events/:id - Get event by ID (Authenticated)
    GET /api/events/status/:status - Get events by status (Authenticated)
    GET /api/events/search?q={query} - Search events by name (Authenticated)
    PATCH /api/events/:id/status - Update event status (Authenticated)
    GET /api/events/stats - Get event statistics (Authenticated)

SOAP Endpoints
    POST /wsdl, operation: getEventByIdRequest - Get event by ID
    POST /wsdl, operation: listAllEventsRequest - List all events
    POST /wsdl, operation: listEventsByStatusRequest - Get events by status
    POST /wsdl, operation: searchEventsByNameRequest - Search events by name
    POST /wsdl, operation: getEventStatsRequest - Get event statistics


# Database Structure
# Since the system uses JSON storage instead of a relational database:

Users → stored in users.json
Events → stored in events.json


Event Structure:
{
  "id": "uuid",
  "routeName": "Shar Planina Trek",
  "routeLengthKm": 12,
  "altitudeDiffM": 800,
  "shortDescription": "Scenic mountain route",
  "status": "active",
  "date": "2025-09-01",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}


Security
Authentication Flow
Users authenticate using JWT (JSON Web Tokens).
Passwords are securely hashed using bcrypt.

# Protected endpoints require:

Authorization: Bearer <token>
Security Features
Token-based authentication
Password hashing
Token blacklist for logout
Protected routes using middleware
Docker Usage
Build Docker Image
docker build -t mountaineering-api .
Run Container
docker run -p 4000:4000 -p 4001:4001 mountaineering-api
Access Services
REST → http://localhost:4000
SOAP → http://localhost:4001/wsdl
Swagger Documentation

# Swagger UI is available at:

http://localhost:4000/api-docs

# OpenAPI JSON:

http://localhost:4000/openapi/v1.json


# Summary
# The Mountaineering Expeditions System demonstrates:

REST and SOAP integration in a single application
Secure authentication using JWT
API documentation with Swagger
Containerized deployment using Docker