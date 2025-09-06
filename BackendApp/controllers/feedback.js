// routes/feedback.js
const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

// POST Feedback
router.post("/submit", async (req, res) => {
    try {
        console.log("BODY:", req.body);
        const { quizId, studentId, feedbackText } = req.body;

        const newFeedback = new Feedback({
            quizId,
            studentId,
            feedbackText
        });

        await newFeedback.save();
        res.status(200).json({ message: "Feedback submitted successfully" });
    } catch (err) {
        console.error("❌ Error while saving feedback:", err);
        res.status(500).json({ error: "Failed to submit feedback" });
    }
});

// GET all feedbacks
router.get("/all", async (req, res) => {
    try {
        const feedbacks = await Feedback.find(); // 🔧 removed populate()
        res.json(feedbacks);
    } catch (err) {
        res.status(500).json({ error: "Unable to fetch feedbacks" });
    }
});

module.exports = router;