import express from "express";
import path from "path";

import pageRoutes from "./src/routes/pageRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";

const PORT = 8080;

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));
app.use(express.static(path.join(process.cwd(), "src", "public")));

app.use(express.urlencoded({ extended: false }));

app.use("/", pageRoutes);
app.use("/", productRoutes);
app.use("/", cartRoutes);

app.listen(PORT, () => console.log("started"));
