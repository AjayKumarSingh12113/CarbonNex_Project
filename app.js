const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();
const entityRoutes = require("./routes/entityRoutes");
const userRoutes = require("./routes/userRoutes");
const calculatorRoutes = require("./routes/calculatorRoutes");

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("./models/User");
const session = require("express-session");
const flash = require("connect-flash");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
main().then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));
async function main(){
    await mongoose.connect(process.env.MONGO_URI);
}

const sessionOptions={
  secret:"secretcode",
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now() + 7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
  }
}

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));


passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) =>{
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currUser = req.user;
  next();
})

app.use("/", entityRoutes);
app.use("/", userRoutes);
app.use("/", calculatorRoutes);

app.get("/", (req, res) => {
    res.render("index");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
});
