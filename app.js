const express = require("express");
const router = require("./Router/userRouter");
const { connectDB } = require("./db");
const session = require("express-session");
const methodOverride = require("method-override");
const app = express();
connectDB();
app.use(methodOverride("_method"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: "test",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use("/", router);
app.set("view engine", "ejs");
app.listen(4000, (req, resp) => {
  console.log("Running....");
});