# Project 3: Database Integration

This project is a Node.js Express API integrated with an SQLite database, serving as the third milestone in the DecodeLabs Full Stack Development track.

## Features
- Fully functional SQLite database integration.
- Strictly parameterized SQL queries to prevent SQL Injection.
- Endpoints for all CRUD operations.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   Or use nodemon for development:
   ```bash
   npm run dev
   ```

## API Endpoints

### 1. Create a User
- **URL:** `/users`
- **Method:** `POST`
- **Body:** `{ "name": "John Doe", "email": "john@example.com" }`
- **Response:** `201 Created`

### 2. Get All Users
- **URL:** `/users`
- **Method:** `GET`
- **Response:** `200 OK` (Array of users)

### 3. Get User by ID
- **URL:** `/users/:id`
- **Method:** `GET`
- **Response:** `200 OK` (Single user object) or `404 Not Found`

### 4. Update a User
- **URL:** `/users/:id`
- **Method:** `PUT`
- **Body:** `{ "name": "Jane Doe", "email": "jane@example.com" }`
- **Response:** `200 OK`

### 5. Delete a User
- **URL:** `/users/:id`
- **Method:** `DELETE`
- **Response:** `200 OK`

## Testing
This project includes automated testing using Jest and Supertest.
Run tests with:
```bash
npm test
```
