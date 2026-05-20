const Product = require('../models/Product');
const Firm = require('../models/Firm');
const multer = require("multer");
const path = require("path"); // <-- FIX 1: Added missing path module import

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function(req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage
});

const addProduct = async (req, res) => {
    try {
        const { productName, price, category, bestseller, description } = req.body;
        
        // Handle image checking safely whether Multer is processing it or not
        const image = req.file ? req.file.filename : undefined;

        const firmId = req.params.firmId;
        const firm = await Firm.findById(firmId);

        if (!firm) {
            return res.status(404).json({ error: "No firm found" });
        }

        // FIX 2: Fixed the object instantiation bracket syntax layout
        const product = new Product({
            productName,
            price,
            category,
            bestseller,
            description,
            image,
            firm: firm._id
        });

      //  const savedProduct = await product.save();
      const savedProduct = await product.save();

        // 1. Run the safety check FIRST to make sure 'products' exists
        if (!firm.products) {
            firm.products = [];
        }

        // 2. Now it is completely safe to push to it
        firm.products.push(savedProduct._id);
        await firm.save();

        res.status(200).json(savedProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

  const getProductByFirm = async(req,res)=>{
    try{
     const firmId =req.params.firmId;
     const firm = await Firm.findById(firmId);
     if(!firm){
        return res.status(404).json({error: "No Firm Found"})
     }
     const restaurantName = firm.firmName;
     const products = await Product.find({firm:firmId});
     res.status(200).json({restaurantName, products});
    }catch(error){
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
  }
const deleteProductById = async(rea,res)=>{
    try {
        const productId = req.params.productId;

        const deleteProduct = await Product.findByIdAndDelete(productId);

        if(!deleteProduct){
            return res.status(404).json({error:"No product found"})
        }
    } catch(error){
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = { addProduct: [upload.single('image'), addProduct],getProductByFirm ,deleteProductById };