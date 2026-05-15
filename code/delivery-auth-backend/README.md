# Delivery Authentication System

A complete backend Node.js and Express solution for delivery verification using OTPs.

## Project Structure
- `server.js`: The main application entry point.
- `models/`: Mongoose schemas for `Order` and `DeliveryOTP`.
- `controllers/`: Request/Response logic for OTP endpoints.
- `services/`: Core business logic (OTP generation/hashing).
- `middlewares/`: Security features including JWT verification, rate limiting, and input validation.
- `routes/`: Express route definitions.

## Setup

1. Install dependencies:
   ```bash
   cd delivery-auth-backend
   npm install
   ```

2. Configure `.env` file based on `.env.example`.
   Ensure you change the secret keys and have a running MongoDB instance.

3. Start the server:
   ```bash
   npm start
   # or for development:
   npm run dev
   ```

## Testing with Curl / Postman

### 0. Create a mock order (for testing)
Before you can test delivery endpoints, an order must exist in MongoDB.
You can create one via a MongoDB client (like MongoDB Compass) or the mongo shell:
```js
db.orders.insert({
  orderId: "ORDER123",
  customerId: "CUST1",
  status: "dispatched",
  createdAt: new Date(),
  updatedAt: new Date()
});
```

### 1. OTP Generation
Generates a 6-digit OTP, stores it hashed in MongoDB, and returns it.
```bash
curl -X POST http://localhost:3000/api/delivery/otp/generate \
-H "Content-Type: application/json" \
-d '{"orderId": "ORDER123"}'
```

### 2. OTP Verification
Verifies the provided OTP against the hash and checks expiry. Returns a signed JWT token representing successful delivery.
```bash
curl -X POST http://localhost:3000/api/delivery/otp/verify \
-H "Content-Type: application/json" \
-d '{"orderId": "ORDER123", "otp": "123456"}'
```

