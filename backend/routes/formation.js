const express = require("express");
const router = express.Router();
const { getFormations, getFormation, addFormation, editFormation, deleteFormation, upload } = require("../controller/formation");
const { isAdmin } = require("../middleware/auth");

router.get("/", getFormations);
router.get("/:id", getFormation);

router.post("/", isAdmin, upload.single('file'), addFormation);
router.put("/:id", isAdmin, upload.single('file'), editFormation);
router.delete("/:id", isAdmin, deleteFormation);

module.exports = router;