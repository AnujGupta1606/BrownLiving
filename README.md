# Brown Living API

A simple Node.js/Express service with two endpoints:

## Endpoints

### GET /products
Returns a hardcoded list of products:
- id
- name
- price

### POST /cart
Accepts JSON body with:
- productId (number)
- quantity (number)

Returns:
- productId
- quantity
- totalPrice

## Usage
1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Access endpoints at `http://localhost:3000/products` and `http://localhost:3000/cart`
