import express from "express";
import path from "path";

import pageRoutes from "./src/routes/pageRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";
import session from "express-session";
import authRouter from "./src/routes/authRouter.js";

const PORT = 8080;

const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 дней
    },
  }),
);


app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));
app.use(express.static(path.join(process.cwd(), "src", "public")));

app.use(express.urlencoded({extended: false}));

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use((req, res, next) => {
  res.locals.lox = "loshped";
  next();
});

app.use("/", pageRoutes);
app.use("/", productRoutes);
app.use("/",  cartRoutes);
app.use("/", authRouter);

app.listen(PORT, () => console.log("started"));
