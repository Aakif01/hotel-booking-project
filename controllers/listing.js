const Listing = require("../models/listing.js");
const opencage = require('opencage-api-client');

const myMapApi = process.env.MAP_API_KEY;

module.exports.index = async (req, res, next) => {
  let allLists = await Listing.find({});
  res.render("./listings/index.ejs", {allLists})
}

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs")
}

module.exports.showListing = async (req, res, next) => {
  let {id} = req.params;
  let data = await Listing.findById(`${id}`).populate({path: "reviews", populate: "author"}).populate("owner");
  if(!data){
    req.flash("error", "No Listing Found");
    res.redirect("/listings");
  }else{
  res.render("listings/show.ejs", {data});
  }
}

module.exports.createListing = async (req, res, next) =>{
let response =await opencage
.geocode({ q: req.body.listing.location, key: myMapApi, limit: 1});

function openCageToGeoJSON(result) {
  const lat = result.geometry.lat;
  const lng = result.geometry.lng;

  return {
    type: "Point",
    coordinates: [lng, lat]
  };
}
const result = openCageToGeoJSON(response.results[0]);

 let url = req.file.path;
  let filename = req.file.filename;
 const newListing = new Listing(req.body.listing);
 newListing.owner = req.user._id
 newListing.image = {url, filename};
 newListing.geometry = result;
 let savedListing = await newListing.save();
 console.log(savedListing)
 req.flash("success", "List added successfully")
 res.redirect("/listings");
}

module.exports.renderEditForm = async (req, res, next) => {
  let {id} = req.params;
  let data = await Listing.findById(`${id}`);
  if(!data){
    req.flash("error", "No Listing Found") 
    res.redirect("/listings");
  } else{
    let origionalImage = data.image.url;
   origionalImage = origionalImage.replace("/upload", "/upload/h_300,w_250");
  console.log(origionalImage);
  res.render("listings/edit.ejs", {data, origionalImage});
  }
}

module.exports.editListing = async (req, res, next) =>{
  let {id} = req.params;
  if(!req.body.listing){
    throw new ExpressError(400, "send valid data for listing")
  }
  let newListing = await Listing.findByIdAndUpdate(`${id}`, req.body.listing);
  if(typeof req.file !== "undefined"){
  let url = req.file.path;
  let filename= req.file.filename;
  newListing.image = {url, filename}
  newListing.save();
  }
  req.flash("success", "List updated successfully");
  res.redirect(`/listings/${id}`);
}

module.exports.deleteListing = async (req, res, next) => {
  let {id} = req.params;
  await Listing.findByIdAndDelete(`${id}`);
  req.flash("success", "List deleted successfully")
  res.redirect("/listings");
}