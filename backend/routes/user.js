const express = require("express");
const router = express.Router();
const { userSignUp, userLogin, getUser, getAllStudents, deleteUser } = require("../controller/user");
const { isAdmin } = require("../middleware/auth");

router.post("/signUp", userSignUp);
router.post("/login", userLogin);
router.get("/user/:id", getUser);

router.get("/students", isAdmin, getAllStudents);
router.delete("/user/:id", isAdmin, deleteUser);

module.exports = router;