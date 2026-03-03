import { Router } from "express";
import { renderPage } from "./renderHelper.js";

const router = Router()

router.get("/", (req, res) => {
    renderPage(res, "pages/home", { pageTitle: "Main" })
})

export default router