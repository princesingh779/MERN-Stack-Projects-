import express from "express";
import {
  HandleRegister,
  HandleLogin,
  HandlePostMethod,
  HandlePostLogin,
} from "../controllers/auth.js";
import { body, validationResult } from "express-validator";

const authRoute = express.Router();

authRoute.get("/register", HandleRegister);

authRoute.post(
  "/register",
  [
    body("username")
      .notEmpty()
      .withMessage("Username Required")
      .isLength({ min: 3 })
      .withMessage("Username too short"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be 6+ characters")
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/)
      .withMessage("Password must contain a capital letter, a number"),

    body("gender")
      .notEmpty()
      .withMessage("Gender not be Empty")
      .isIn(["male", "female", "others"])
      .withMessage("Gender must be either male, female, or others"),
  ],
  HandlePostMethod
);

authRoute.get("/login", HandleLogin);

authRoute.post("/login", HandlePostLogin);

export default authRoute;
