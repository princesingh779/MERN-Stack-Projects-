import { nanoid } from "nanoid";
// const URL = require("../models/url");
import URL from "../models/url.js";

export default async function handleGenerateNewShortURL(req, res) {
  console.log("I am inside of url shortner function.");
  const body = req.body;

  if (!body.url) return res.status(400).json({ error: "url is required" });

  const existedURL = await URL.findOne({ redirectURL: body.url });

  if (existedURL && existedURL.length != 0)
    return res.render("Home", {
      msg: "This url is already Existed",
    });
  const shortId = nanoid(8);

  console.log(shortId);

  await URL.create({
    shortId: shortId,
    redirectURL: body.url,
    visitedHistory: [],
  });

  const allUrls = await URL.find({});

  res.render("Home", {
    id: shortId,
    urls: allUrls,
  });
}

export async function handleAnalyticsURLs(req, res) {
  const shortId = req.params.shortId;

  const result = await URL.findOne({ shortId: shortId });

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}
