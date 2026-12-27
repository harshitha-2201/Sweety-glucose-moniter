const express = require('express')
const router = express.Router()


const {addReading , getReadings , updateReading ,     deleteReading
} = require('../controllers/readingController')
const verifyToken = require('../middleware/authMiddleware')

//add a glucose reading

router.post('/' , verifyToken,addReading)
router.get("/", verifyToken, getReadings);
router.put("/:id", verifyToken, updateReading);
router.delete("/:id", verifyToken, deleteReading);

module.exports = router