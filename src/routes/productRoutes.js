import express from "express";
import productService from "../services/productService.js";
import { renderPage } from "./renderHelper.js";

const router = express.Router();

router.get("/products", (req, res) => {
  renderPage(res, "pages/products", {
    pageTitle: "Товары",
    products: productService.getAllProducts(),
  });
});

router.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = productService.findProductById(id);

  if (!product) {
    return res.status(404).render("pages/notfound");
  }

  renderPage(res, "pages/product", {
    pageTitle: product.name,
    product,
  });
});

export default router;
