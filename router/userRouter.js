const express = require("express");
const {
  registerForm,
  register,
  loginForm,
  login,
  dashboard,
  logout,
  addForm,
  addEmp,
  editForm,
  editEmpData,
  deleteEmp,
} = require("../Controller/userController");

const router = express.Router();

router.get("/", registerForm);
router.post("/register", register);
router.get("/login", loginForm);
router.post("/login", login);
router.get("/dashboard", dashboard);
router.get("/logout", logout);
router.get("/addForm", addForm);
router.post("/addForm", addEmp);
router.get("/edit/:id", editForm);
router.patch("/edit/:id", editEmpData);
router.delete("/delete/:id", deleteEmp);
module.exports = router;