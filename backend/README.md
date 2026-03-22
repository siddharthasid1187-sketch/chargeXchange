# ChargeXchange Backend

This is the Node.js + Express backend service for the ChargeXchange application. It provides simple authentication endpoints (Sign Up & Login) using an SQLite database and serves as the API backend for the ChargeXchange frontend.

## Technologies Used
* **Node.js** & **Express** - Fast, unopinionated web framework for APIs.
* **SQLite3** - Lightweight, file-based SQL database storing user credentials and profiles.
* **CORS** - Middleware enabling secure cross-origin requests from the React frontend.

## Installation & Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install all dependencies:**
   ```bash
   npm install
   ```

## Running the Server

Start the backend server using the following command:
```bash
npm start
```
*The server will start listening on [http://localhost:8000](http://localhost:8000).*

## API Endpoints

### 1. Register User
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "id": "ev-user-123",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword",
    "role": "ev-user",
    "evModel": "Tesla Model 3",
    "walletAddress": "0x123...",
    "batteryLevel": 100
  }
  ```
- **Description**: Registers a new user. The data schema perfectly matches the `User` TypeScript interface in the frontend app.

### 2. Login User
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "email": "jane@example.com",
    "password": "securepassword",
    "role": "ev-user"
  }
  ```
- **Description**: Validates user credentials against the SQLite database. Returns user information upon successful logic.

## Database

The database configuration lives in `database.js`. Upon the first run, it automatically provisions the `database.sqlite` file and builds the `users` table if they do not exist.
