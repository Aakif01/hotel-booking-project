const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} = require("../schema.js");
const {isAuthenticated, isOwner} = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer')
const {storage} = require("../cloudconfig.js");
const upload = multer({ storage })

const validateSchema = (req, res, next) => {
  let {error} = listingSchema.validate(req.body);
  if(error){
    let errMsg = error.details.map( (el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else{
    next();
  }
}

router
.route("/")
.get( wrapAsync(listingController.index))
.post(isAuthenticated, validateSchema, upload.single("listing[image]"), wrapAsync(listingController.createListing));

router.get("/new", isAuthenticated, listingController.renderNewForm);

router
.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isAuthenticated, upload.single("listing[image]"), validateSchema, isOwner, wrapAsync(listingController.editListing))
.delete(isAuthenticated, isOwner, wrapAsync(listingController.deleteListing));

router.get("/:id/edit", isAuthenticated, wrapAsync(listingController.renderEditForm));

module.exports = router;