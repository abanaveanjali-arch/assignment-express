const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const empModel = require("../Model/userModel");
const userModel = require("../Model/userModel");
const registerForm = async (req, resp) => {
  resp.render("register");
};

const register = async (req, resp) => {
  try {
    const { uname, email, password } = req.body;
    const hashpassword = await bcrypt.hash(password, 10);
    await userModel.create({
      uname,
      email,
      password: hashpassword,
    });
    resp.redirect("/login");
  } catch (error) {
    console.log(error);
  }
};
const loginForm = async (req, resp) => {
  resp.render("login");
};

const login = async (req, resp) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      req.session.email = req.body.email;
      resp.redirect("/dashboard");
    } else {
      resp.redirect("/login");
    }
  } catch (error) {
    console.log(error);
  }
};

const dashboard = async (req, resp) => {
  try {
    if (!req.session.email) {
      resp.redirect("/login");
    } else {
      const result = await userModel.find();
      resp.render("dashboard", { result });
    }
  } catch (error) {
    console.log(error);
  }
};

const logout = async (req, resp) => {
  req.session.destroy(() => {
    resp.redirect("/login");
  });
};

const addEmp = async (req, resp) => {
  try {
    const { uname, email, age } = req.body;
    await userModel.create({ uname, email, age });
    resp.redirect("/dashboard");
  } catch (error) {
    console.log(error);
  }
};
const addForm = async (req, resp) => {
  resp.render("addForm");
};
const editForm = async (req, resp) => {
  const emp = await userModel.findById(req.params.id);
  resp.render("edit", { emp });
};
const editEmpData = async (req, resp) => {
  try {
    await userModel.findByIdAndUpdate(req.params.id, req.body);
    resp.redirect("/dashboard");
  } catch (error) {
    console.log(error);
  }
};
const deleteEmp = async (req, resp) => {
  try {
    console.log("Deleting ID:", req.params.id);

    const deleted = await userModel.findByIdAndDelete(req.params.id);
    console.log("Deleted Record:", deleted);

    resp.redirect("/dashboard");
  } catch (error) {
    console.log("Delete Error:", error);
  }
};

module.exports = {
  register,
  registerForm,
  login,
  loginForm,
  dashboard,
  logout,
  addEmp,
  addForm,
  editForm,
  editEmpData,
  deleteEmp,
};