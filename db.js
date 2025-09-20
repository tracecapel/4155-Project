const mongoose = require("mongoose");

async function main() {
  await mongoose.connect("mongodb://localhost:27017/Database", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  const db = mongoose.connection;
  db.on("error", console.error.bind(console, "connection error:"));
  db.once("open", function () {
    console.log("Connected to MongoDB!");
  });
  const userSchema = new mongoose.Schema({
    username: String,
    password: String,
  });

  const User = mongoose.model("User", userSchema);

  const admin = new User({ username: "Trace", password: "Trace" });
  await admin.save();

  const users = await User.find();
  console.log(users);
}
