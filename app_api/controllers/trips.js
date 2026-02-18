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

const tripsAddTrip = async(req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });


    const q = await newTrip.save();

        if (!q) 
            {
            // empty database
                return res
                    .status(400)
                    .json(err);
        } else {
            // new trip
                return res
                    .status(200)
                    .json(q);
        }
}

// PUT: /trips/:tripCode - adds a new trip
// regardless of outcome, response includes HTML status code
// and json message
const tripsUpdateTrip = async(req, res) => {
    const q = await Model
        .findOneAndUpdate(
            { "code": req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();

        if (!q) 
            {
            // empty database
                return res
                    .status(400)
                    .json("err");
        } else {
            // new trip
                return res
                    .status(200)
                    .json(q);
        }
};

// DELETE: /trips/:tripCode - deletes a trip
// Regardless includes an HTML Status code and json message
const tripsDeleteTrip = async(req, res) => {
    const q = await Model
        .findOneAndDelete(
            { "code": req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();

        if (!q) 
            {
            // empty database
                return res
                    .status(400)
                    .json("err");
        } else {
            // new trip
                return res
                    .status(200)
                    .json(q);
        }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};