const Formations = require("../models/formation");
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads/images');
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + path.extname(file.originalname);
    cb(null, filename);
  }
});

const upload = multer({ storage: storage });

const getFormations = async (req, res) => {
  const formations = await Formations.find();
  return res.json(formations);
};

const getFormation = async (req, res) => {
  const formation = await Formations.findById(req.params.id);
  res.json(formation);
};

const addFormation = async (req, res) => {
  try {
    const { title, description, time } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: "Champ obligatoire!" });
    }

    const image = req.file ? req.file.filename : null;

    const newFormation = await Formations.create({
      title,
      description,
      time,
      image
    });
    return res.status(201).json(newFormation);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const editFormation = async (req, res) => {
  try {
    const { title, description, time } = req.body || {};
    let formation = await Formations.findById(req.params.id);
    if (!formation) return res.status(404).json({ message: "Formation non trouvée" });

    const updateData = { title, description, time };
    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updated = await Formations.findByIdAndUpdate(req.params.id, updateData, { new: true });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: "error", error: err.message });
  }
};

const deleteFormation = async (req, res) => {
  try {
    const deleted = await Formations.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Formation non trouvée" });
    return res.status(200).json({ message: "Formation supprimée avec succès" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports = { getFormations, getFormation, addFormation, editFormation, deleteFormation, upload };