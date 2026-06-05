import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import { removeSession, isAuthenticated } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
};

const protectedRoutes = ["/home"];

export const navigateTo = (path) => {
  if (protectedRoutes.includes(path) && !isAuthenticated()) {
    history.pushState({}, "", "/");
    router();
    return;
  }

  if (path === "/" && isAuthenticated()) {
    history.pushState({}, "", "/home");
    router();
    return;
  }

  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");
  const path = window.location.pathname;

  // Protect routes
  if (protectedRoutes.includes(path) && !isAuthenticated()) {
    history.replaceState({}, "", "/");
    app.innerHTML = routes["/"]();
    return;
  }

  // Redirect authenticated users away from login
  if (path === "/" && isAuthenticated()) {
    history.replaceState({}, "", "/home");
    app.innerHTML = routes["/home"]();
    return;
  }

  const view = routes[path] || routes["/"];
  app.innerHTML = view();
};

export const initRouter = () => {
  document.body.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-link]");
    if (link) {
      event.preventDefault();
      navigateTo(link.getAttribute("href"));
      return;
    }

    const button = event.target.closest("#logoutBtn");
    if (button) {
      event.preventDefault();
      removeSession();
      navigateTo("/");
    }
  });

  window.addEventListener("popstate", router);
};
