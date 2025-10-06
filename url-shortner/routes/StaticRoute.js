import express from "express";
import URL from "../models/url.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const allUrls = await URL.find({});
  console.log(allUrls);
  res.render("Home", {
    urls: allUrls,
    id: undefined,
  });
});

export default router;
