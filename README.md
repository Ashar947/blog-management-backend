# Blog Management Backend

This is the backend service for the **Blog Management** application. It provides a robust, scalable RESTful API built with **NestJS** and **MongoDB**, designed to support a modern blogging platform with role-based access control, content management, and commenting features.

## Tech Stack

- **Framework**: [NestJS](https://nestjs.com/)
- **Database**: MongoDB (via [Mongoose](https://mongoosejs.com/))
- **Authentication**: JWT (JSON Web Tokens) & bcrypt
- **Validation**: `class-validator` & `class-transformer`
- **API Documentation**: Swagger (`@nestjs/swagger`)

## Modules Description

The application is structured in a modular way, adhering to NestJS best practices. Below is a description of the core modules located in `src/modules`:

### 1. Auth Module (`src/modules/auth`)

Handles everything related to user authentication and session management.

- **Registration & Login**: Secure user registration and login flows.
- **JWT Authentication**: Generates access and refresh tokens.
- **Token Refreshing**: Allows refreshing short-lived access tokens via a secure refresh token endpoint.
- **Role-based Access**: In conjunction with custom guards and decorators, it ensures endpoints are protected and accessible only to authorized users.

### 2. User Module (`src/modules/user`)

Manages user accounts, profiles, and author-specific operations.

- **User Management**: Creating and retrieving users (e.g., finding a user by email or ID).
- **Author Dashboard**: Provides aggregated statistics for an author's dashboard, including the total number of posts, total published posts, and total drafts.

### 3. Post Module (`src/modules/post`)

The core content management module handling the lifecycle of blog posts.

- **CRUD Operations**: Create, read, update, and delete blog posts.
- **Publishing Workflow**: Supports `DRAFT` and `PUBLISHED` statuses. Authors can save drafts and publish them later.
- **Pagination & Filtering**: Endpoints support pagination (`page`, `pageSize`) and filtering by `search` (title) and `tag`. Returns data in a standardized paginated format.
- **Access Control**: Differentiates between fetching all public published posts vs. fetching an author's personal posts (including drafts).

### 4. Comment Module (`src/modules/comment`)

Manages user interaction and engagement on posts.

- **Adding Comments**: Authenticated users can leave comments on published posts.
- **Fetching Comments**: Retrieves all comments associated with a specific post, populating user details (like name and role) to display them correctly on the frontend.

## Common & Core Features

- **Guards & Decorators**: Custom decorators (like `@Public()`, `@Roles()`) and guards to handle role-based access and authentication bypass for public endpoints.
- **Standardized Interfaces**: Standardized request and response interfaces (e.g., `UserRequest`, `ListParams`) ensuring consistency.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB instance running locally or via a cloud provider like Atlas

### Installation

```bash
# Install dependencies
npm install
```

### Environment Setup

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/blog-db
ACCESS_SECRET=your_jwt_access_secret
```

### Running the Application

```bash
# Development watch mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

### API Documentation

Once the application is running, you can explore the API documentation, schemas, and test the endpoints directly via Swagger UI. Navigate to:
`http://localhost:3000/api` (or whichever path your setup uses for Swagger).
