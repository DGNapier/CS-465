const mongoose = require("mongoose");
const Trip = require("../models/travlr");
const Model = mongoose.model("trips");

// GET: /trips - lists all trips
// Regardless, needs to include html status
// and json message to the client

const tripsList = async(req, res) => {
    const q = await Model
        .find({})
        .exec();

    if (!q) 
    {
        // empty database, returned nothing
        return res
            .status(404)
            .json(err);   
    } else {
        return res
            .status(200)
            .json(q);
    }
};

// GET /trips/:tripCode, gets us a SINGLE trip
// Regardless as well, html status code + json message to client
const tripsFindByCode = async(req, res) => {
    const q = await Model
        .find({"code" : req.params.tripCode}) // This gives us a record
        .exec();
    
    if (!q) {
        return res
            .status(404)
            .json(err);
    } else {
        return res
            .status(200)
            .json(q)
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};