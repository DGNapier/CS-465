const mongoose = require("mongoose");
const User = require("../models/user");
const passport = require("passport");

const register = async (req, res) => {
    // Validation message to make sure has correct paramaters
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({"message": "All fields required."});
    }

    const user = new User(
        {
            name: req.body.name,
            email: req.body.email,
            password: ""
        }
    );

    user.setPassword(req.body.password)
    const q = await user.save();

    if (!q) {
        // database returned nothing
        return res
            .status(400)
            .json(err);
    } else {
        // returning the user's new token
        const token = user.generateJWT();
        return res
            .status(200)
            .json({token});
    }
};

const login = async (req, res) => {
    // Validating email and password are present
    if (!req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({"message": "All fields required."});
    }

    // Delegating authentication to password module
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            // error in authentication
            return res
                .status(404)
                .json(err);
        }

        if (user) {
            // auth succeeded - generate JWT and return to caller
            const token = user.generateJWT();
            res
                .status(200)
                .json({token});
        } else {
            // auth failed
            res
                .status(401)
                .json(info);
        }
    }) (req, res);
};

module.exports = {
    register,
    login
};