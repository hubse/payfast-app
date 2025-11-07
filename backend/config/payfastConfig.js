import dotenv from "dotenv";
dotenv.config();

const SANDBOX = process.env.PAYFAST_SANDBOX === 'true';

export const PAYFAST_URL = SANDBOX
  ? 'https://sandbox.payfast.co.za/eng/process'
  : 'https://www.payfast.co.za/eng/process';

export const MERCHANT_ID = process.env.PAYFAST_MERCHANT_ID;
export const MERCHANT_KEY = process.env.PAYFAST_MERCHANT_KEY;
export const PASS_PHRASE = process.env.PAYFAST_PASS_PHRASE || '';
