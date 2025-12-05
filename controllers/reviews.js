const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

module.exports.createReview = async (req, res) => {
  let {id} = req.params;
  let newReview = new Review(req.body.review);
  newReview.author = res.locals.currentUser._id;
  let listing = await Listing.findById(id);
  listing.reviews.push(newReview);
  console.log(listing);
  await newReview.save();
  await listing.save()
  req.flash("success", "Review Added");
  res.redirect(`/listings/${id}`);
}

  module.exports.destroyReview = async (req, res) => {
  let {id, reviewsId} = req.params;
  let listing = await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewsId}});
 await Review.findByIdAndDelete({_id: reviewsId});
 req.flash("success", "review Deleted");
 res.redirect(`/listings/${id}`);
  }