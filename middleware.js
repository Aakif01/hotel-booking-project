const Listing = require("./models/listing.js");
const Review = require("./models/review.js");

module.exports.isAuthenticated = (req, res, next) => {
  if(!req.isAuthenticated()){
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "you need to login first");
    return res.redirect("/login");
  } else{
    next();
  }
}

module.exports.saveRedirectUrl = (req, res, next) => {
  if(req.session.redirectUrl){
  res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
}

module.exports.isOwner = async (req, res, next) => {
  let {id} = req.params;
  let listing = await Listing.findById(id);
  if(!res.locals.currentUser._id.equals(listing.owner._id)){
    req.flash("error", "You don't have permission to access");
    return res.redirect(`/listings/${id}`);
  }
  next();
}

module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewsId } = req.params;
  let review = await Review.findById(reviewsId);
  console.log(review)
  if(!review.author.equals(res.locals.currentUser._id)){
    req.flash("error", "You don't have permission to delete");
    return res.redirect(`/listings/${id}`);
  }
  next();
}