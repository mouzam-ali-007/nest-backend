# Projects API Documentation

## Overview

This API provides endpoints for managing projects with MongoDB integration.

## Prerequisites

- MongoDB server running on `mongodb://localhost:27017`
- Node.js and npm installed

## Installation

1. Install dependencies:

```bash
npm install
```

2. Start MongoDB server (if not already running)

3. Start the application:

```bash
npm run start:dev
```

### Using curl:

```bash
# Create a project
curl -X POST http://localhost:3000/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Industrial Warehouse",
    "type": "Commercial",
    "price": 500000,
    "date": "2024-01-15T00:00:00.000Z"
  }'

# Get all projects
curl http://localhost:3000/projects

# Get project by ID
curl http://localhost:3000/projects/PROJECT_ID
```

## Database

- Database: `industrial-park`
- Collection: `projects`
- MongoDB connection: `mongodb://localhost:27017/industrial-park`

## API Endpoints

### Create Project

**POST** `/projects`

Creates a new project.

**Request Body:**

```json
{
  "name": "Project Name",
  "type": "Project Type",
  "price": 1000,
  "date": "2024-01-15T00:00:00.000Z"
}
```

**Response:**

```json
{
  "_id": "project_id",
  "name": "Project Name",
  "type": "Project Type",
  "price": 1000,
  "date": "2024-01-15T00:00:00.000Z",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

### Get All Projects

**GET** `/projects`

Returns all projects.

**Response:**

```json
[
  {
    "_id": "project_id",
    "name": "Project Name",
    "type": "Project Type",
    "price": 1000,
    "date": "2024-01-15T00:00:00.000Z",
    "createdAt": "2024-01-15T10:00:00.000Z",
    "updatedAt": "2024-01-15T10:00:00.000Z"
  }
]
```

### Get Project by ID

**GET** `/projects/:id`

Returns a specific project by ID.

**Response:**

```json
{
  "_id": "project_id",
  "name": "Project Name",
  "type": "Project Type",
  "price": 1000,
  "date": "2024-01-15T00:00:00.000Z",
  "createdAt": "2024-01-15T10:00:00.000Z",
  "updatedAt": "2024-01-15T10:00:00.000Z"
}
```

**Error Response (404):**

```json
{
  "statusCode": 404,
  "message": "Project not found"
}
```

## Example Usage
