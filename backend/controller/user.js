const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSignUp = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email et mot de passe sont obligatoires" });
    }
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ error: "Email déjà existant" });
    }
    const hashpwd = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      email,
      password: hashpwd,
      role: role 
    });

    let token = jwt.sign({
      id: newUser._id,
      email: newUser.email,
      role: newUser.role },
      process.env.SECRET_KEY
    );

    return res.status(200).json({ token, user: newUser });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email et mot de passe sont obligatoires" });
    }
    let user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      let token = jwt.sign(
        { email: user.email, id: user._id, role: user.role },
        process.env.SECRET_KEY
      );

      return res.status(200).json({ token, user });
    } else {
      return res.status(400).json({ error: "Données invalides" });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "Utilisateur non trouvé" });
    res.json({ email: user.email, role: user.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
  
const getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "user" }).select("-password");
    return res.status(200).json(students);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) {
      return res.status(404).json({ error: "Étudiant non trouvé" });
    }
    return res.status(200).json({ message: "Étudiant supprimé avec succès" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

module.exports = { userLogin, userSignUp, getUser, getAllStudents, deleteUser };

