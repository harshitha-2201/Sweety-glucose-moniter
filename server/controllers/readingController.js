const pool = require('../config/db');

const addReading = async (req, res) => {
    try {
        const { reading_date, time_slot, value } = req.body;

        console.log("Received Body:", req.body);

        // Validate required fields
        if (!reading_date || !time_slot || value === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Validate glucose value
        if (!Number.isInteger(value) || value < 40 || value > 600) {
            return res.status(400).json({
                message: "Glucose value must be an integer between 40 and 600"
            });
        }

        // Get logged-in user's ID
        const userId = req.user.userId;

        const result = await pool.query(
            `INSERT INTO readings
            (user_id, reading_date, time_slot, value)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [userId, reading_date, time_slot, value]
        );

        res.status(201).json({
            message: "Glucose reading added successfully",
            reading: result.rows[0]
        });

    } catch (error) {
        console.error("Add Reading Error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "A reading already exists for this time slot and date"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

//get all reading 

const getReadings = async(req , res) =>{
    try{
        const userId = req.user.userId
        const result = await pool.query(
            `SELECT *
             FROM readings
             WHERE user_id = $1
             ORDER BY reading_date DESC, created_at DESC`,
            [userId]
        )
        res.status(200).json({
            message: "Readings fetched successfully",
            count: result.rows.length,
            readings: result.rows
        });
    }catch (error) {
        console.error("Get Readings Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
}
}

const updateReading = async (req, res) => {
    try {
        const userId = req.user.userId;
        const readingId = req.params.id;

        const { reading_date, time_slot, value } = req.body;

        // Validate required fields
        if (!reading_date || !time_slot || value === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Validate glucose value
        if (!Number.isInteger(value) || value < 40 || value > 600) {
            return res.status(400).json({
                message: "Glucose value must be an integer between 40 and 600"
            });
        }

        const result = await pool.query(
            `UPDATE readings
             SET reading_date = $1,
                 time_slot = $2,
                 value = $3,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $4 AND user_id = $5
             RETURNING *`,
            [reading_date, time_slot, value, readingId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Reading not found"
            });
        }

        res.status(200).json({
            message: "Reading updated successfully",
            reading: result.rows[0]
        });

    } catch (error) {
        console.error("Update Reading Error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "A reading already exists for this time slot and date"
            });
        }

        if (error.code === "23514") {
            return res.status(400).json({
                message: "Invalid time slot or glucose value"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const deleteReading = async (req, res) => {
    try {
        const userId = req.user.userId;
        const readingId = req.params.id;

        const result = await pool.query(
            `DELETE FROM readings
             WHERE id = $1 AND user_id = $2
             RETURNING *`,
            [readingId, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Reading not found"
            });
        }

        res.status(200).json({
            message: "Reading deleted successfully",
            reading: result.rows[0]
        });

    } catch (error) {
        console.error("Delete Reading Error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    addReading,
    getReadings,
    updateReading,
    deleteReading
};
