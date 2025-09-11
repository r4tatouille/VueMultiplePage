import { createRouter, createWebHistory } from "vue-router";
import Products from "../views/Products.vue";
import owner from "../views/Owner.vue";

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
      component: () => import("../views/Products.vue"),
      children: [
        {
          path: "owner",
          name: "owner",
          component: () => import("../views/Owner.vue"),
        },
      ],
    },
  ],
});

export default routes;
