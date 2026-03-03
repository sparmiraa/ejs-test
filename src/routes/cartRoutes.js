import { Router } from "express";
import { renderPage } from "./renderHelper.js";
import cartService from "../services/cartService.js";

const router = Router();


export function requireAuth(req, res, next) {
  if (!req.session.user) return res.redirect("/login");
  next();
}


router.get("/cart", requireAuth, (req, res) => {
  renderPage(res, "pages/cart", {
    pageTitle: "Cart",
    cart: cartService.getCartView(),
  });
});

router.post("/cart/add", (req, res) => {
  cartService.addToCart(Number(req.body.productId));
  res.redirect("back");
});

router.post("/cart/remove", (req, res) => {
  cartService.removeFromCart(Number(req.body.productId));
  res.redirect("/cart");
});

export default router;
