import { MERCHANT_ID, MERCHANT_KEY, PASS_PHRASE, PAYFAST_URL } from "../config/payfastConfig.js";
import crypto from "crypto";

export const createPayment = (req, res) => {
  const { amount, item_name, item_description } = req.body;

  const data = {
    merchant_id: MERCHANT_ID,
    merchant_key: MERCHANT_KEY,
    return_url: "http://localhost:5173/payment-success",
    cancel_url: "http://localhost:5173/payment-cancel",
    notify_url: "http://localhost:3000/api/payments/notify",
    m_payment_id: crypto.randomUUID(),
    amount:  Number(amount).toFixed(2),
    item_name,
    item_description,
  };

  // Generate signature
  data.signature = generateSignature(data,PASS_PHRASE);

  // console.log(data);

  // Now safely encode for URL (once only)
  const queryString = new URLSearchParams(data).toString();
  const paymentUrl = `${PAYFAST_URL}?${queryString}`;

  console.log("paymentUrl:", paymentUrl);

  res.json({ url: paymentUrl });
};

const generateSignature = (data, passPhrase = null) => {
  // Create parameter string
  let pfOutput = "";
  for (let key in data) {
    if(data.hasOwnProperty(key)){
      if (data[key] !== "") {
        pfOutput +=`${key}=${encodeURIComponent(data[key].trim()).replace(/%20/g, "+")}&`
      }
    }
  }

  // Remove last ampersand
  let getString = pfOutput.slice(0, -1);
  if (passPhrase !== null) {
    getString +=`&passphrase=${encodeURIComponent(passPhrase.trim()).replace(/%20/g, "+")}`;
  }

  return crypto.createHash("md5").update(getString).digest("hex");

}; 

export const paymentNotify = (req, res) => {
  console.log('Payment notification received:', req.body);
  res.sendStatus(200);
};
