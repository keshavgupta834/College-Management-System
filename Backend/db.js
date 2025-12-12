const mongoose = require('mongoose');
mongoose.set("strictQuery", true);
  
const mongoURI ="mongodb+srv://college_event:Keshav1711@events.yazxetf.mongodb.net/?appName=events";
const connectToMongo = () => {
   mongoose.connect(
    mongoURI,
    { useNewUrlParser: true },
    () => {
      console.log("connected to mongodb successfully");
    }
  );
};

module.export = connectToMongo();
