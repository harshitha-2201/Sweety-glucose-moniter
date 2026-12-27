const pool = require("../config/db");

// Get daily glucose report
const getDailyReport = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Date is required"
            });
        }

        // Get readings and daily statistics
        const result = await pool.query(
            `SELECT
                reading_date,
                time_slot,
                value,
                MAX(value) OVER() AS highest,
                MIN(value) OVER() AS lowest,
                ROUND(AVG(value) OVER(), 1) AS average,
                COUNT(*) OVER() AS total_readings
             FROM readings
             WHERE user_id = $1
             AND reading_date = $2
             ORDER BY
                CASE time_slot
                    WHEN 'Morning' THEN 1
                    WHEN 'After breakfast' THEN 2
                    WHEN 'After lunch' THEN 3
                    WHEN 'After dinner' THEN 4
                END`,
            [userId, date]
        );

        res.status(200).json({
            message: "Daily report fetched successfully",
            date,
            summary: result.rows.length > 0 ? {
                highest: result.rows[0].highest,
                lowest: result.rows[0].lowest,
                average: result.rows[0].average,
                total_readings: result.rows[0].total_readings
            } : {
                highest: null,
                lowest: null,
                average: null,
                total_readings: 0
            },
            readings: result.rows.map(row => ({
                time_slot: row.time_slot,
                value: row.value
            }))
        });

    } catch (error) {
        console.error("Daily Report Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const getMonthToDateReport = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Date is required"
            });
        }

        const result = await pool.query(
            `SELECT
                MAX(value) AS highest,
                MIN(value) AS lowest,
                ROUND(AVG(value), 1) AS average,
                COUNT(*) AS total_readings
             FROM readings
             WHERE user_id = $1
             AND reading_date >= DATE_TRUNC('month', $2::DATE)::DATE
             AND reading_date <= $2::DATE`,
            [userId, date]
        );

        res.status(200).json({
            message: "Month-to-date report fetched successfully",
            start_date: `${date.substring(0, 7)}-01`,
            end_date: date,
            summary: result.rows[0]
        });

    } catch (error) {
        console.error("Month-to-Date Report Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

// Get previous month glucose report
const getPreviousMonthReport = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({
                message: "Date is required"
            });
        }

        const result = await pool.query(
            `WITH period AS (
                SELECT
                    (DATE_TRUNC('month', $2::DATE) - INTERVAL '1 month')::DATE AS start_date,
                    (DATE_TRUNC('month', $2::DATE) - INTERVAL '1 day')::DATE AS end_date
            )
            SELECT
                period.start_date,
                period.end_date,
                MAX(readings.value) AS highest,
                MIN(readings.value) AS lowest,
                ROUND(AVG(readings.value), 1) AS average,
                COUNT(readings.id) AS total_readings
            FROM period
            LEFT JOIN readings
                ON readings.user_id = $1
                AND readings.reading_date BETWEEN period.start_date AND period.end_date
            GROUP BY period.start_date, period.end_date`,
            [userId, date]
        );

        const report = result.rows[0];

        res.status(200).json({
            message: "Previous month report fetched successfully",
            start_date: report.start_date,
            end_date: report.end_date,
            summary: {
                highest: report.highest,
                lowest: report.lowest,
                average: report.average,
                total_readings: report.total_readings
            }
        });

    } catch (error) {
        console.error("Previous Month Report Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
module.exports = { getDailyReport , getMonthToDateReport ,    getPreviousMonthReport

 };