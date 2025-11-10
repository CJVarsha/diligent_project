# README for E-Commerce Server

This is the server-side of the E-Commerce application. It is built using Node.js and Express.js, and it connects to a MongoDB database using Mongoose.

## Features

- RESTful API for managing products and orders.
- Mongoose models for Product and Order.
- Routes for handling product and order-related requests.

## Getting Started

### Prerequisites

- Node.js
- MongoDB Atlas account

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the server directory:
   ```
   cd e-commerce-site/server
   ```

3. Install the dependencies:
   ```
   npm install
   ```

### Configuration

- Update the database connection settings in `src/config/db.js` to connect to your MongoDB Atlas instance.

### Running the Server

To start the server, run:
```
npm start
```

The server will be running on `http://localhost:5000`.

## API Endpoints

- **GET /api/products**: Fetch all products.
- **GET /api/products/:id**: Fetch a product by ID.
- **POST /api/orders**: Create a new order.

## License

This project is licensed under the MIT License.