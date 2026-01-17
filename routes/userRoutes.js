
const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/User");




router.get("/register", (req, res) => {
  res.render("register");
});


router.post("/register", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const newUser = new User({ username, email, role });
    const registeredUser = await User.register(newUser, password);

    req.login(registeredUser, err => {
      if (err) return next(err);

      if (registeredUser.role === "admin") {
        return res.redirect("/login");
      } else {
        return res.redirect("/dashboard");
      }
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/register");
  }
});



// GET Login
router.get("/login", (req, res) => {
  res.render("login.ejs");
});

// POST Login
router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  (req, res) => {
    if (req.user.role === "admin") {
      res.redirect("/admin/dashboard");
    } else {
      res.redirect("/user/dashboard");
    }
  }
);

router.get("/admin/dashboard", (req, res) => {
  res.render("adminDashboard/adminD", {
    page: "dashboard"
  });
});

router.get("/user/dashboard", (req, res) => {
  res.render("userDashboard/userD.ejs" ,{
    page: "userdashboard"
  });
});


router.get("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.flash("success", "Logged out successfully");
    res.redirect("/");
  });
});

module.exports = router;
