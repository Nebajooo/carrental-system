const mongoose = require("mongoose");

function connectDB() {
  mongoose.connect("mongodb://127.0.0.1:27017/carrent", {
    useUnifiedTopology: true,
    useNewUrlParser: true,
  });

  const connection = mongoose.connection;
  connection.on("connected", () => {
    console.log("MongoDB Connection Successful");
  });
  connection.on("error", () => {
    console.log("MongoDB Connection Error");
  });
}

connectDB();

module.exports = mongoose;
