const mongoose = require("mongoose");
// PORT = 8000
const mongoURI = "mongodb://127.0.0.1:27017/"

const connectToMongo = () => {
    mongoose.connect(mongoURI) .then(() => {
        console.log("Database is connected");
      })
      .catch((error) => {
        console.log(error);
    })
};

module.exports = connectToMongo;