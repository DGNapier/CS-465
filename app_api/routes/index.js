const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");

// defining route for our trips endpoint
router
    .route("/trips")
    .get(tripsController.tripsList); // GET method

// GET method tripsFindByCode
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode);


module.exports = router;