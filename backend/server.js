const express = require("express");
const path = require("path"); 
require('dotenv').config();

const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const connectDb = require("./config/connectionDB");
const PORT = process.env.PORT || 3000;
connectDb();

app.use("/formation", require("./routes/formation"));
app.use("/", require("./routes/user"));

app.listen(PORT, (err) => {
    console.log(`app est en PORT ${PORT}`);
});