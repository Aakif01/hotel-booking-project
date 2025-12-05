require('dotenv').config()
if(process.env.NODE_ENV != "production")
console.log(process.env) 

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const flash = require("connect-flash");
const session = require("express-session");
const MongoStore = require('connect-mongo').default;
const cookieParser = require("cookie-parser");
const passport = require("passport");
const LocalStratergy = require("passport-local");
const User = require("./models/user.js");
const listing = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const user = require("./routes/user.js")
const multer = require("multer");
const upload = multer({ dest: 'uploads/' });

const dbUrl = process.env.ATLASDB_URL;
main()
.then( () => console.log("Connected to backend"))
.catch( (err) => console.log(err) );

async function main(){
  await mongoose.connect(dbUrl);
}

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.use(express.static("public"));
app.set("includes", path.join(__dirname, "includes"));

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET
  },
  touchAfter: 24*3600
});

store.on("error", () => {
  console.log("ERROR in MONGO SESSION STORE", error)
})

const sessionVariables = {
  store: store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true
};

app.use(cookieParser(process.env.SECRET))
app.use(session(sessionVariables));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStratergy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use( (req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currentUser = req.user;
  next();
});

app.use("/listings", listing);
app.use("/listings/:id/reviews", reviews);
app.use("/", user);

app.all(/.*/, (req, res, next)=>{
  next(new ExpressError(404, "Page not found"));
});

app.use( (err, req, res, next) => {
  let {statusCode=500, message="Something went wrong"} = err
  res.status(statusCode).render("error.ejs", {statusCode, message})
})

app.listen(8080, ()=> {
  console.log("server is listening on port 8080");
});