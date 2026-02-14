# SQL Class - User Management System

A simple Express.js application for managing users with MySQL database.

## Features

- View all users
- Add new users
- Edit user information
- Delete users (with password verification)

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd SQL\ Class
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update the values with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_DATABASE=myapp
   DB_PASSWORD=your_password
   PORT=8080
   ```

4. **Set up database**
   - Run the SQL schema from `schema.sql` to create the database and tables

5. **Start the server**
   ```bash
   node index.js
   ```

6. **Access the application**
   - Open your browser and go to `http://localhost:8080`

## Technologies Used

- Node.js
- Express.js
- MySQL
- EJS (templating)
- Faker.js (for generating fake data)

## Routes

- `GET /` - Home page (list all users)
- `GET /users/new` - Add new user form
- `POST /users` - Create new user
- `GET /user/:id/edit` - Edit user form
- `PATCH /user/:id` - Update user
- `DELETE /user/:id` - Delete confirmation
- `POST /user/:id/confirm` - Password verification for delete
- `POST /user/:id/delete` - Delete user (with password check)
