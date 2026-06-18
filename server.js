const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Routes
const eventRoutes = require("./routes/eventRoutes");
const authRoutes = require("./routes/authRoutes"); // 🔥 IMPORTANT

app.use("/api/events", eventRoutes);
app.use("/api/auth", authRoutes); // 🔥 IMPORTANT
app.use("/api/events", require("./routes/eventRoutes"));

// Home
app.get("/", (req, res) => {
    res.send("Event Website Running");
});

// MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});