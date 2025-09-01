# Express Cart Service

A simple Node.js/Express service that provides APIs for managing products and calculating cart totals.

## Features

- GET /products: Retrieve a list of available products
- POST /cart: Calculate total price for a product based on ID and quantity

## Installation

1. Clone the repository or download the files.
2. Navigate to the project directory.
3. Install dependencies:

```bash
npm install
```

## Usage

Start the server:

```bash
npm start
```

The server will run on `http://localhost:3000`.

## API Endpoints

### GET /products

Returns a JSON array of all available products.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Bottle",
    "price": 250
  },
  {
    "id": 2,
    "name": "Bag",
    "price": 500
  },
  {
    "id": 3,
    "name": "Laptop",
    "price": 50000
  },
  {
    "id": 4,
    "name": "Phone",
    "price": 20000
  },
  {
    "id": 5,
    "name": "Headphones",
    "price": 3000
  },
  {
    "id": 6,
    "name": "Shoes",
    "price": 1200
  }
]
```

### POST /cart

Calculates the total price for a given product ID and quantity.

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 2
}
```

**Response:**
```json
{
  "productId": 1,
  "quantity": 2,
  "totalPrice": 500
}
```

**Error Response (if product not found):**
```json
{
  "error": "Product not found"
}
```

## Dependencies

- Express: Web framework for Node.js
- body-parser: Middleware for parsing JSON request bodies

## License

This project is open source and available under the [MIT License](LICENSE).
