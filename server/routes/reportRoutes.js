const express = require("express");
const router = express.Router();

const { getDailyReport ,     getMonthToDateReport , getPreviousMonthReport
 } = require("../controllers/reportController");
const verifyToken = require("../middleware/authMiddleware");

router.get("/daily", verifyToken, getDailyReport);
router.get("/month-to-date", verifyToken, getMonthToDateReport);
router.get("/previous-month", verifyToken, getPreviousMonthReport);

module.exports = router;