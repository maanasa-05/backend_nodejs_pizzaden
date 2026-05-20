const Vendor = require('../models/vendor');
const jwt = require('jsonwebtoken');
const dotEnv = require('dotenv');

dotEnv.config()

const secretKey = process.env.WhatIsYourName

const verifyToken =async(req, res ,next)=>{

const token = req.headers.token;

if (!token) {
    return res.status(401).json({ error: "Token is required" });
} else {
    try {
        const decoded = jwt.verify(token, secretKey);
        const vendor = await Vendor.findById(decoded.vendorId);
        if (!vendor) {
            return res.status(404).json({ error: "vendor not found" });
        }

        req.vendorId = vendor._id;
        next();
   } catch (error) {
    console.error(error); // This will print the ACTUAL error message
    res.status(500).json("internal server error");
}
}

}
module.exports = verifyToken