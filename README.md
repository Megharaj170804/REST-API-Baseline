# REST API Basics - Beginner Friendly Project

This project demonstrates the fundamentals of REST (Representational State Transfer) APIs through a simple Node.js application. It covers key concepts with real-world implementation examples.

## What is REST?

REST is an architectural style for designing networked applications. It uses HTTP to make calls between machines, treating data as resources that can be created, read, updated, or deleted using standard HTTP methods.

In this project, we implement a REST API for managing users, where each user is a resource.

## The Six Constraints of REST

REST is defined by six architectural constraints:

1. **Uniform Interface**: All API interactions use the same interface (HTTP methods and URIs). Our API uses consistent patterns like `/users` for the collection and `/users/:id` for individual resources.

2. **Stateless**: Each request contains all information needed. No server-side sessions. Our API doesn't store session data between requests.

3. **Cacheable**: Responses can be cached. Our API uses standard HTTP caching headers (though not explicitly shown here).

4. **Client-Server**: Separation of concerns. The client handles the UI, server handles data. Our Express server focuses on data operations.

5. **Layered System**: Architecture can have layers (proxies, load balancers). Our simple setup doesn't show this, but it's possible to add.

6. **Code on Demand (Optional)**: Servers can send executable code. Not implemented in this basic example.

## HTTP Methods

HTTP methods indicate the desired action:

- **GET**: Retrieve data (Safe and Idempotent)
  - `GET /users` - Get all users
  - `GET /users/1` - Get user with ID 1

- **POST**: Create new resources (Not safe, not idempotent)
  - `POST /users` - Create a new user

- **PUT**: Update existing resources (Idempotent, not safe)
  - `PUT /users/1` - Update user with ID 1

- **DELETE**: Remove resources (Idempotent, not safe)
  - `DELETE /users/1` - Delete user with ID 1

## Resource Naming

Resources are named using URIs (Uniform Resource Identifiers):

- Use nouns, not verbs: `/users` instead of `/getUsers`
- Use plural nouns for collections: `/users`
- Use IDs for specific resources: `/users/1`
- Keep it simple and consistent

## Safety Related to API

Safety refers to whether an operation modifies data:

- **Safe operations**: Don't change server state (GET)
- **Unsafe operations**: Can change server state (POST, PUT, DELETE)

Our API includes basic safety measures:
- Input validation for required fields
- Proper error handling
- Use of appropriate HTTP status codes

## HTTP Status Codes

Status codes indicate the result of the request:

- **200 OK**: Successful GET/PUT request
- **201 Created**: Successful POST request
- **204 No Content**: Successful DELETE request
- **400 Bad Request**: Invalid request data
- **404 Not Found**: Resource doesn't exist

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. **Access the Web Interface:**
   Open your browser and go to `http://localhost:3001` to see the interactive user management interface. This beginner-friendly UI demonstrates all REST API operations:
   - Add new users with the form
   - View all users in a clean list
   - Edit users inline
   - Delete users with confirmation
   - See real-time feedback for all operations

4. Test the API using curl or a tool like Postman:

   - Get all users:
     ```bash
     curl http://localhost:3001/users
     ```

   - Get a specific user:
     ```bash
     curl http://localhost:3001/users/1
     ```

   - Create a new user:
     ```bash
     curl -X POST http://localhost:3001/users -H "Content-Type: application/json" -d '{"name":"Alice","email":"alice@example.com"}'
     ```

   - Update a user:
     ```bash
     curl -X PUT http://localhost:3001/users/1 -H "Content-Type: application/json" -d '{"name":"John Updated","email":"john.updated@example.com"}'
     ```

   - Delete a user:
     ```bash
     curl -X DELETE http://localhost:3001/users/1
     ```

## Real-World Implementation Notes

This is a simplified example. In production, you'd add:
- Database integration (MongoDB, PostgreSQL)
- Authentication and authorization
- Input sanitization and validation libraries
- Rate limiting
- Logging and monitoring
- HTTPS
- Pagination for large datasets
- API versioning

The concepts demonstrated here form the foundation for building robust REST APIs used in real-world applications like social media platforms, e-commerce sites, and mobile app backends.