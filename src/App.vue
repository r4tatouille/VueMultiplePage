<script setup>
import Home from "./views/Home.vue";
import About from "./views/About.vue";
import Nav from "./components/Nav.vue";
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <Nav />
  <button @click="count++">Count is: {{ count }}</button>
  <main>
    <RouterView />
  </main>
</template>
