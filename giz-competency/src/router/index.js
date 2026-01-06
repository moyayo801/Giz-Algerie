import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Admin from "../views/Admin.vue";
import EditConsultant from "../components/EditConsultant.vue";
import Login from "../views/Login.vue";
import Home_competency from "../views/Home_competency.vue";
import Home_support from "../views/Home_support.vue";
import EditCompetency from "../components/editCompetency.vue";
import Editadmin from "../components/Editadmin.vue";
import AddConsultant from "../components/addConsultant.vue";

const routes = [
  { path: "/", redirect: "/home" },
  { path: "/home", name: "home", component: Home },
  { path: "/competency", name: "competency", component: Home_competency },
  { path: "/support", name: "support", component: Home_support },
  {
    path: "/admin",
    name: "admin",
    component: Admin,
    meta: { requiresAuth: true },
  },
  {
    path: "/edit/:id",
    name: "edit_consultant",
    component: EditConsultant,
    props: true,
  },
  {
    path: "/edit/admin/:id",
    name: "edit_admin",
    component: Editadmin,
    props: true,
  },
  { path: "/login", name: "login", component: Login },
  {
    path: "/ManageCompetencies",
    name: "ManageCompetencies",
    component: EditCompetency,
  },
  {
    path: "/create/:email",
    name: "create_consultant",
    component: AddConsultant,
    props: true, // Pass email from query parameters
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const isLoggedIn = !!localStorage.getItem("accessToken");
    if (isLoggedIn) {
      next();
    } else {
      next("/login");
    }
  } else {
    next();
  }
});

export default router;
