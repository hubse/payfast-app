<template>
  <div>
    <input v-model="amount" type="number" placeholder="Enter Amount" />
    <input v-model="itemName" type="text" placeholder="Item Name" />
    <button @click="payNow">Pay with PayFast</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';

const amount = ref(100);
const itemName = ref("Sample Product");

const payNow = async () => {
  try {
    const res = await axios.post('http://localhost:3000/api/payments/create', {
      amount: amount.value.toString().trim(),
      item_name: itemName.value.toString().trim(),
      item_description: "blahblahblah"
    });

    // Redirect user to PayFast
    window.location.href = res.data.url;
  } catch (err) {
    console.error("Payment Error:", err);
    alert("Failed to initiate payment");
  }
};
</script>
