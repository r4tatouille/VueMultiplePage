<script setup>
import { useRoute, RouterView } from "vue-router";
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
    <div>
      <p>{{ product.name }} - {{ product.year }}</p>
      <p>{{ product.price }}</p>
    </div>
    <router-view></router-view>
  </div>
</template>
