# HypeDrop API

Exclusive Streetwear & Sneaker Drop Manager - A RESTful API for managing high-end sneaker inventory.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Authentication:** JWT (JSON Web Tokens) + bcrypt
- **Validation:** Joi
- **Tools:** Postman / VS Code

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/hypedrop
JWT_SECRET=your_secret_key_here
```

### 3. Start MongoDB

Make sure MongoDB is running on your system.

### 4. Run the Server

Development mode (with nodemon):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## API Endpoints

### Authentication (Public)

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "sneakerhead",
  "email": "user@example.com",
  "password": "password123",
  "role": "user"
}
```

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** Returns JWT token (valid for 1 hour)

### Sneakers (Protected - Requires Authentication)

**Note:** All sneaker endpoints require a valid JWT token in the Authorization header:

```
Authorization: Bearer <your_token_here>
```

#### Get All Sneakers

```http
GET /api/sneakers
```

**Filtering & Search:**

- `?brand=Nike` - Filter by brand
- `?minPrice=200` - Filter by minimum resale price
- `?search=Jordan` - Search by model name (case-insensitive)

**Example:**

```http
GET /api/sneakers?brand=Nike&minPrice=150&search=Jordan
```

#### Get Single Sneaker

```http
GET /api/sneakers/:id
```

### Sneakers (Admin Only)

**Note:** These endpoints require authentication + admin role.

#### Create Sneaker

```http
POST /api/sneakers
Content-Type: application/json
Authorization: Bearer <admin_token>

{
  "modelName": "Air Jordan 1 High OG",
  "brand": "Nike",
  "size": 10,
  "retailPrice": 170,
  "resalePrice": 450,
  "condition": "Deadstock",
  "releaseDate": "2023-12-01",
  "isInStock": true
}
```

**Validation Rules:**

- `modelName`: String, min 3 characters (required)
- `brand`: Must be one of: Nike, Adidas, New Balance, Yeezy, Jordan (required)
- `size`: Number, min 4, max 18 (required)
- `retailPrice`: Number, min 0 (required)
- `resalePrice`: Number, min 0 (required)
- `condition`: Must be one of: Deadstock, Near Deadstock, Used (required)
- `releaseDate`: Date (optional)
- `isInStock`: Boolean (optional, default: true)

#### Update Sneaker

```http
PUT /api/sneakers/:id
Content-Type: application/json
Authorization: Bearer <admin_token>

{
  "resalePrice": 500,
  "isInStock": false
}
```

#### Delete Sneaker

```http
DELETE /api/sneakers/:id
Authorization: Bearer <admin_token>
```

## Project Structure

```
/project-root
  ├── /config
  │     └── db.js                    # MongoDB connection
  ├── /controllers
  │     ├── authController.js        # Register/Login logic
  │     └── sneakerController.js     # CRUD operations
  ├── /middleware
  │     ├── authMiddleware.js        # JWT verification & role check
  │     └── validateMiddleware.js    # Joi validation
  ├── /models
  │     ├── User.js                  # User schema
  │     └── Sneaker.js               # Sneaker schema
  ├── /routes
  │     ├── authRoutes.js            # /api/auth routes
  │     └── sneakerRoutes.js         # /api/sneakers routes
  ├── .env                           # Environment variables
  ├── .env.example                   # Example environment file
  ├── .gitignore                     # Git ignore file
  ├── package.json                   # Dependencies
  ├── README.md                      # Documentation
  └── server.js                      # Application entry point
```

## Database Models

### User

- `username`: String (unique, required)
- `email`: String (unique, required)
- `password`: String (hashed, required)
- `role`: String (enum: 'user', 'admin', default: 'user')

### Sneaker

- `modelName`: String (required)
- `brand`: String (required)
- `size`: Number (required)
- `retailPrice`: Number (required)
- `resalePrice`: Number (required)
- `releaseDate`: Date
- `isInStock`: Boolean (default: true)
- `condition`: String (enum: 'Deadstock', 'Near Deadstock', 'Used')
