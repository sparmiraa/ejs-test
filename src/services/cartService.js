import productService from "./productService.js";

const cart = [];

class cartService {
  addToCart(productId, qty = 1) {
    const item = cart.find((x) => (x.productId === productId));
    if (item) {
      item.quantity += qty;
    } else {
      cart.push({productId, quantity: qty});
    }
  }

  removeFromCart(productId) {
    const idx = cart.findIndex((x) => x.productId === productId);
    if (idx !== -1) cart.splice(idx, 1);
  }

  getCartView() {
    const items = cart
      .map((ci) => {
        const p = productService.findProductById(ci.productId);
        if (!p) return null;
        return {
          productId: ci.productId,
          quantity: ci.quantity,
          product: p,
          lineTotal: p.price * ci.quantity,
        };
      })
      .filter(Boolean);

    const total = items.reduce((sum, it) => sum + it.lineTotal, 0);

    return {items, total};
  }
}

export default new cartService();
