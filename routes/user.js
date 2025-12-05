const express = require("express");
const router = express.Router();
const User = require("../models/user.js")
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");
const wrapAsync = require("../utils/wrapAsync.js")
const userController = require("../controllers/user.js");

router
.route("/signup")
.get(userController.renderSignupForm)
.post( wrapAsync(userController.signUpUser) );

router
.route("/login")
.get(userController.renderLoginForm)
.post( saveRedirectUrl, passport.authenticate("local", 
  { failureRedirect: "/login", failureFlash: true }),
wrapAsync(userController.loginUser));
  
router.get("/logout", (req, res) => {
  req.logout( (err) => {
    if(err){
      next(err);
    }
    req.flash("success", "You are logged out!")
    res.redirect("/listings");
    
  });
});

module.exports = router;