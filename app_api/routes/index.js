const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");

// defining route for our trips endpoint
router
    .route("/trips")
    .get(tripsController.tripsList) // GET method
    .post(tripsController.tripsAddTrip); // POST method to add a trip

// GET method tripsFindByCode
// PUT method routes tripsUpdateTrip - requires parameter
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip);

module.exports = router;