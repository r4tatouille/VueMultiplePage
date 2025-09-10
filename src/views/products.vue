<script setup>
import { useRoute } from "vue-router";
import products from "../data/products.json";

const route = useRoute();
const product = products.find(
  (product) => product.id === parseInt(route.params.id)
);

console.log(route.params.id);
</script>
<template>
  <div>
    <h1>Product</h1>
  </div>
</template>
