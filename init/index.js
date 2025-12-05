const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const data = require("./data.js");

main()
.then( () => {console.log("connected to database")})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

async function insertData(){
  try{
  await Listing.deleteMany({});
  for(list of data){
    list.owner = "6918a5be2b8fa8a22769ad62";
  }
   let result = await Listing.insertMany(data);
   console.log(result);
   console.log("data inserted");

  } catch(e){
    console.log(e)
  }
}

insertData(); 