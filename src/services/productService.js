import { products } from "../data/products.js";

class productService {
  getAllProducts() {
    return products;
  }

  findProductById(id) {
    return products.find((p) => (p.id === id)) ?? null;
  }
}

export default new productService();
