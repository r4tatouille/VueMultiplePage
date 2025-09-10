import { createRouter, createWebHistory } from "vue-router";

const routes = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("../views/Home.vue"),
    },
    {
      path: "/about",
      name: "about",
      component: () => import("../views/About.vue"),
    },
    {
      path: "/products/:id",
      name: "product",
      component: () => import("../views/products.vue"),
    },
  ],
});

export default routes;
