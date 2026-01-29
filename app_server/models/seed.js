// Bringing in DB connection
const Mongoose = require("./db");
const Trip = require("./travlr");

// reading data
var fs = require("fs");
var trips = JSON.parse(fs.readFileSync("./data/trips.json", "utf-8"));

// deleting existing records, inserting seed data
const seedDB = async() => {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

// closing connecting safely and exiting
seedDB().then(async () => {
    await Mongoose.connection.close();
    process.exit(0);
});