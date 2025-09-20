const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

const mongoose = require("mongoose");
const User = require("./user.model");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

mongoose.connect("mongodb://localhost:27017/yourdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.redirect("/");
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Route to get all users (or with query)
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find(); // Mongoose query
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Serve static js files from public folder
app.use(express.static(path.join(__dirname, "templates/public")));

// Serve index.html on root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "templates/index.html"));
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
