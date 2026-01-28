const mongoose = require("mongoose");
const express = require("express");
const app = express();
require("dotenv").config();
const port = process.env.PORT || 8080;
const initRouter = require("./routes/init");

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // 👈 IMPORTANT for forms

app.set("view engine", "ejs");
app.set("views", "./views");


async function main() {
  await mongoose.connect(process.env.MONGO_URI);
}

main()
  .then(() => {
    console.log("MongoDB connection successfully");
  })
  .catch((error) => {
    console.log("Error: ", error);
  });

//Routes
app.use("/api", initRouter);

app.listen(port, () => {
  console.log(`Server running on localHost:${port}`);
});
