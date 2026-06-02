const express = require("express");
const dotEnv = require('dotenv');
const mongoose = require('mongoose');
const vendorRoutes = require('./routes/vendorRoutes');
const bodyParser = require('body-parser');
const firmRoutes = require('./routes/firmRoutes');
const productRoutes =require('./routes/productRoutes')
const cors = require("cors");
const dns = require("dns");
const path = require('path')
dns.setServers(["1.1.1.1","8.8.8.8"]);

const app = express();

const PORT =process.env.PORT || 4000;

dotEnv.config();
app.use(cors())

// Increased timeout helps with slow mobile data connections
mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 30000 
})
.then(() => console.log(" MongoDB connected successfully!"))
.catch((error) => {
    console.log(" Connection Error Detail:");
    console.log(error.message);
});
app.use(bodyParser.json());
app.use('/vendor',vendorRoutes);
app.use('/firm',firmRoutes)
app.use('/product',productRoutes);
app.use('/uploads',express.static('uploads'));

app.listen(PORT, () => {
    console.log(`Server started and running at ${PORT}`);
});

app.get('/', (req, res) => {
    res.send("<h1>WELCOME TO PIZZA DEN</h1>");
});