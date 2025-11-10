# E-Commerce Site

This is an e-commerce website that allows users to explore products, view product details, and manage a shopping cart. The application is built using React for the frontend and Node.js with Express for the backend, with MongoDB Atlas as the database.

## Project Structure

The project is divided into two main parts: the client and the server.

### Client

The client-side of the application is built with React and includes the following components:

- **Header**: Displays the navigation links.
- **ProductCard**: Shows individual product details.
- **ProductList**: Maps through an array of products and renders a ProductCard for each product.
- **Cart**: Displays items in the shopping cart and the total price.
- **Checkout**: Handles the checkout process for users.

### Pages

- **Home**: The homepage that renders the ProductList component.
- **ProductDetail**: Displays detailed information about a selected product.
- **CartPage**: Renders the Cart component.

### Context

- **CartContext**: Manages the shopping cart state, including functions to add, remove, and clear items.

### Server

The server-side of the application is built with Node.js and Express, and includes:

- **Models**: Mongoose models for products and orders.
- **Routes**: API routes for handling product and order-related requests.
- **Database Configuration**: Connects to MongoDB using Mongoose.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository.
2. Navigate to the `client` directory and run `npm install` to install the frontend dependencies.
3. Navigate to the `server` directory and run `npm install` to install the backend dependencies.
4. Set up your MongoDB Atlas database and update the connection string in `server/src/config/db.js`.
5. Start the server by running `node server/src/server.js`.
6. Start the client by running `npm start` in the `client` directory.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License.