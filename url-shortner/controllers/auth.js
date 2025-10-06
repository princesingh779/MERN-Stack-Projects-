import { validationResult } from "express-validator";
import USER from "../models/auth.js";
import bcrypt from "bcrypt";
export async function HandleRegister(req, res) {
  res.render("Register");
}

export async function HandlePostMethod(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("Register", {
      msg: errors.array()[0].msg,
    });
  }

  const { username, password, gender } = req.body;
  
  
  try {
    const user = await USER.findOne({ username });

    if (user) {
      return res.status(409).render("Register", {
        msg: "username is already registered!",
      });
    }

    const status = await USER.create({ username, password, gender });

    if (status) {
      res.status(500).render("Register", {
        msg: "Please try again to Register.",
      });
    }

    // now at this point share the cookies and JWT

    
    // Create a new session and then pass to the home page
    res.status(201).render("Home", {
      username,
    });
  } catch (err) {
    res.status(500).render("Register", {
      msg:"Server Error, Please try later!"
    })
  }
}

export function HandleLogin(req, res, next) {
  res.render("LoginPage");
}

export async function HandlePostLogin(req, res, next) {
  // check for the details are valid
  const { username, password } = req.body;

  try {
    const user = await USER.findOne({ username });

    if (!user) {
      return res.status(404).render("LoginPage", {
        msg: "User not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(404).render("LoginPage", {
        msg: "Invalid Password",
      });
    }

    // you could use session or JWT here
    req.session.user = user;
    console.log("User Logged in Successfully", user.username);
    res.render("Home", {
      username: user.username,
    });
  } catch (err) {
    console.log("Login Err : ", err);
    res.status(500).render("LoginPage", {
      msg: "Server Error , try Again Later",
    });
  }
}
