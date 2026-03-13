const express = require("express");
const router = express.Router();

//middleware
const checkLogin = require("../middleware/checkLogin.js");

//controller
const createJournal = require("../controller/journal/createJournal.js");
const getJournals = require("../controller/journal/getJournals.js");
const getJournalById = require("../controller/journal/getJournalById.js");
const analyzeJournal = require("../controller/journal/analyzeJournal.js");
const getInsights = require("../controller/journal/getInsights.js");

//routes
router.post("/journal", checkLogin, createJournal);
router.get("/journal", checkLogin, getJournals);
router.get("/journal/insights", checkLogin, getInsights);
router.post("/journal/analyze", checkLogin, analyzeJournal);
router.get("/journal/:id", checkLogin, getJournalById);

module.exports = router;
