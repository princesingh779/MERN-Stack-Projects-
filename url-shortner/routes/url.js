import express from "express";
import handleGenerateNewShortURL, {
  handleAnalyticsURLs,
} from "../controllers/url.js";

const urlRoute = express.Router();

urlRoute.post("/", handleGenerateNewShortURL);
urlRoute.get("/analytics/:shortId", handleAnalyticsURLs);

export default urlRoute;
