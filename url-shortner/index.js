import express from "express";
import urlRoute from "./routes/url.js";
import { connectToMongoDB } from "./connect.js";
import StaticUrl from "./routes/StaticRoute.js";
import URL from "./models/url.js";
import authRoute from "./routes/authRoute.js";
const app = express();

const PORT = 3000;

connectToMongoDB("mongodb://127.0.0.1:27017/short-url").then(() =>
  console.log("mongodb connected.")
);

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));


//this route is reposible for authentication
app.use("/", authRoute);

//this route is reponsible for
app.use("/", StaticUrl);
app.use("/url", urlRoute);

// app.get("/test", async (req, res) => {
//   try {
//     const allUrls = await URL.find({});
//     console.log("All urls where here : ", allUrls);
//     return res.render("Home", {
//       urls: allUrls,
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).send("Server Error");
//   }
// });

// app.get("/:shortId", async (req, res) => {
//   const shortId = req.params.shortId;
//   const entry = await URL.findOneAndUpdate(
//     {
//       shortId: shortId,
//     },
//     {
//       $push: {
//         visitHistory: { timestamp: Date.now() },
//       },
//     }
//   );

//   res.redirect(entry.redirectURL);
// });
app.listen(PORT, () => console.log(`Server started at PORT : ${PORT}`));
