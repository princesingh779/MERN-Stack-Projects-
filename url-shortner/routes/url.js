import express from "express";
import  handleGenerateNewShortURL  from "../controllers/url.js";

const urlRoute = express.Router();

urlRoute.post("/", handleGenerateNewShortURL);

export default urlRoute;
