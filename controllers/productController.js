const Product = require("../models/Product");


// ✅ CREATE PRODUCT (Admin)



// ✅ GET ALL PRODUCTS + SEARCH/FILTER
exports.getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      featured,
    } = req.query;

    let query = { isActive: true };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (category) query.category = category;

    if (featured) query.isFeatured = true;

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(query).sort("-createdAt");

    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ GET SINGLE PRODUCT
exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ msg: "Not found" });

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ UPDATE PRODUCT (Admin)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ DELETE PRODUCT (Admin)
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({ msg: "Product deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


// ✅ STOCK CHECK (helper)
exports.checkStock = async (productId, qty) => {
  const product = await Product.findById(productId);

  if (!product || product.stock < qty) {
    throw new Error("Out of stock");
  }

  return product;
};

exports.createProduct = async (req, res) => {
  try {
    const { title, price, stock } = req.body;

    if (!title || !price) {
      return res.status(400).json({ msg: "Title & price required" });
    }

    const images = req.files ? req.files.map(file => file.path) : [];

    const product = await Product.create({
      ...req.body,
      images,
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
