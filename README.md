# PayFast Vue.js + Node.js Demo App

A demo application demonstrating PayFast payment integration using Vue.js for the frontend and Node.js/Express for the backend.

## Overview

This application provides a simple checkout interface where users can enter an amount and item name, then initiate a payment through PayFast. The backend generates secure payment links and handles server-to-server notifications from PayFast.

## Features

- Simple Vue.js frontend with a checkout form
- Node.js/Express backend for payment processing
- PayFast integration (sandbox and live modes)
- Secure signature generation for payments
- Server-to-server notification handling
- CORS enabled for frontend-backend communication

## Tech Stack

### Frontend
- Vue.js 3
- Vite (build tool)
- Axios (HTTP client)

### Backend
- Node.js
- Express.js
- Body-parser (middleware)
- Crypto (for signature generation)
- Dotenv (environment variables)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- PayFast merchant account (for live payments)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd payfast-vue-nodejs
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Setup

1. Create a `.env` file in the `backend` directory with your PayFast credentials:
   ```
   PAYFAST_SANDBOX=true  # Set to false for live payments
   PAYFAST_MERCHANT_ID=your_merchant_id
   PAYFAST_MERCHANT_KEY=your_merchant_key
   PAYFAST_PASS_PHRASE=your_passphrase  # Optional, but recommended for security
   ```

2. Update the return and cancel URLs in `backend/controllers/paymentController.js` if needed (currently set to localhost:5173).

## Running the Application

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```
   The backend will run on http://localhost:3000

2. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on http://localhost:5173

3. Open http://localhost:5173 in your browser to access the checkout form.

## API Endpoints

### POST /api/payments/create
Creates a PayFast payment link.

**Request Body:**
```json
{
  "amount": 100,
  "item_name": "Sample Product",
  "item_description": "Test Description"
}
```

**Response:**
```json
{
  "url": "https://sandbox.payfast.co.za/eng/process?..."
}
```

### POST /api/payments/notify
Handles PayFast server-to-server notifications.

**Note:** This endpoint logs the notification data. In a production app, you should verify the signature and update your database accordingly.

## Usage

1. Enter an amount and item name in the checkout form.
2. Click "Pay with PayFast".
3. You'll be redirected to PayFast's secure payment page.
4. After payment, you'll be redirected back to the success or cancel URL.

## Development

- Frontend uses Vite for fast development and hot reloading.
- Backend uses ES modules (type: "module" in package.json).
- PayFast sandbox mode is enabled by default for testing.

## Security Notes

- Always use HTTPS in production.
- Store sensitive credentials securely (use environment variables).
- Verify PayFast signatures in the notify endpoint for production use.
- Implement proper error handling and logging.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for demonstration purposes. Please review PayFast's terms of service before using in production.
