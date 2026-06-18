const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const auth = require("../middleware/auth");

// PUBLIC - VIEW EVENTS
router.get("/", async (req, res) => {
    const events = await Event.find();
    res.json(events);
});

// ADMIN ONLY - ADD EVENT
router.post("/", auth, async (req, res) => {
    const event = new Event(req.body);
    await event.save();
    res.json(event);
});

// ADMIN ONLY - UPDATE
router.put("/:id", auth, async (req, res) => {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(event);
});

router.delete("/:id", async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: "Event deleted" });
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;