const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/courses", courseRouter);

mongoose
  .connect("mongodb://127.0.0.1:27017/courseDB")
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log("Server is running on port " + PORT);
    });
  })
  .catch((error) => {
    console.log(error);
  });
