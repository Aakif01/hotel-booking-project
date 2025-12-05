const User = require("../models/user.js")

module.exports.renderSignupForm = (req, res) => {
  res.render("./users/signup.ejs");
} 

module.exports.signUpUser = async (req, res) => {
  try{
 let {username, email, password} = req.body;
 let registeredUser = new User({
   username: username,
   email: email
 });
 let response = await User.register(registeredUser, password);
 
 console.log(response);
 req.login(registeredUser, (err) => {
   if(err){
     next(err);
   }
   req.flash("success", "Welcome to wanderlust!");
   res.redirect("/listings");
 });
 
  }catch(e){
    req.flash("error", e.message);
    res.redirect("/signup");
  }
}

module.exports.renderLoginForm = (req, res) => {
  res.render("./users/login.ejs")
}

module.exports.loginUser = async (req, res) => {
    req.flash("success", "welcome back to wanderlust");
    redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  }