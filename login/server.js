const express = require("express");
const app = express();
const passport = require("passport");
const LocalStratergy = require("passport-local");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const User = require("./models/user.js");
const ExpressError = require("./utiles/EpressError.js");

const sessionVariables = {
  secret: "adhjsfstksfjad",
  resave: false,
  saveUninitialized: true
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.use(cookieParser("adhjsfstksfjad"));

app.use(passport.initialize());
app.use(session(sessionVariables));
app.use(passport.session());
app.use(express.urlencoded({extended: true}));

passport.use(new LocalStratergy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

main()
.then( () => {console.log("connected to database")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

app.get("/", (req, res) => {
  res.render("sign-up.ejs");
})

app.post("/", async (req, res) => {
  let {username, email, password} = req.body;
  let currentUser = new User({
    username: username,
    email: email
  });
  
let response =  await User.register(currentUser, password);
console.log(response);
res.send("user signed in successfully")
});

app.get("/login", (rew, res) => {
  res.render("login.ejs")
});

app.post("/login", passport.authenticate("local", {failureRedirect: "/login"}), (req, res) => {
  res.send("user logged in successfully");
});

app.use( (err, req, res, next) => {
  let {statusCode=500, message="errorOccured"} = err;
  res.send(`statusCode:${statusCode} message: ${message}`)
})


app.listen(3000, ()=> {
  console.log("listening to port 3000");
})