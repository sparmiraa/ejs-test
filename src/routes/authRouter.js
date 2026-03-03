import { Router } from "express";
import { renderPage } from "./renderHelper.js";

const router = Router();

// фейковый юзер (позже заменишь на БД)
const DEMO_USER = {
  id: 1,
  email: "admin@test.com",
  password: "123456",
  name: "Admin",
};

router.get("/login", (req, res) => {
  // если уже залогинен — на главную/профиль
  if (req.session.user) return res.redirect("/");
  renderPage(res, "pages/login", { pageTitle: "Login", error: null });
});

router.post("/login", (req, res) => {
  const email = (req.body.email ?? "").trim().toLowerCase();
  const password = String(req.body.password ?? "");

  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    req.session.user = { id: DEMO_USER.id, email: DEMO_USER.email, name: DEMO_USER.name, isAlisa: false };
    return res.redirect("/"); // или /profile
  }

  return renderPage(res, "pages/login", {
    pageTitle: "Login",
    error: "Неверный email или пароль",
    email,
  });
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    // на всякий случай чистим cookie (имя по умолчанию connect.sid)
    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
});

export default router;