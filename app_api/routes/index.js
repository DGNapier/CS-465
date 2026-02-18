const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

router.route("/register").post(authController.register);
router.route("/login").post(authController.login);

// method to authenticate our JWT
function authenticateJWT(req, res, next) {
    console.log("In middleware");

    const authHeader = req.headers["authorization"];
    console.log("Auth header: "  + authHeader);

    if (authHeader == null) 
        {
            console.log("Auth header required but NOT PRESENT!!");
            return res.sendStatus(401);
        }

        let headers = authHeader.split(" ");
        if (headers.length < 1)
        {
            console.log("Not enough tokens in auth header: " + headers.length);
            return res.sendStatus(501);
        }

        const token = authHeader.split(" ")[1];
        console.log("Token: " + token);

        if (token == null) 
        {
            console.log("Null Bearer Token");
            return res.sendStatus(401);
        }

        console.log(process.env.JWT_SECRET);
        console.log(jwt.decode(token));

        const verified = jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
            if (err) 
            {
                return res.sendStatus(401).json("Token Validation Error!");
            }
            req.auth = verified;  // setting  the auth param to the decoded object
        });
        next();
}

// login endpoint
router
    .route("/login")
    .post(authController.login);

// registration endpoint
router
    .route("/register")
    .post(authController.register);

// defining route for our trips endpoint
router
    .route("/trips")
    .get(tripsController.tripsList) // GET method
    .post(authenticateJWT, tripsController.tripsAddTrip); // POST method to add a trip

// GET method tripsFindByCode
// PUT method routes tripsUpdateTrip - requires parameter
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(tripsController.tripsDeleteTrip);
module.exports = router;