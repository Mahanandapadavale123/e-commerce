import Product from "../model/product.model.js";

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, imageUrl, catId, subcatId, collectionId, stock, isFeatured } = req.body;
    const product = new Product({ name, description, price, imageUrl, catId, subcatId, collectionId, stock, isFeatured });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.catId) filter.catId = req.query.catId;
    if (req.query.subcatId) filter.subcatId = req.query.subcatId;
    if (req.query.collectionId) filter.collectionId = req.query.collectionId;
    if (req.query.isFeatured) filter.isFeatured = req.query.isFeatured === "true";

    const products = await Product.find(filter)
      .populate("catId", "name")
      .populate("subcatId", "name")
      .populate("collectionId", "name");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("catId", "name")
      .populate("subcatId", "name")
      .populate("collectionId", "name");
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, imageUrl, catId, subcatId, collectionId, stock, isFeatured } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price, imageUrl, catId, subcatId, collectionId, stock, isFeatured },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
