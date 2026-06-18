const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    title: String,
    category: String,
    location: String,
    date: Date,
    description: String
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);