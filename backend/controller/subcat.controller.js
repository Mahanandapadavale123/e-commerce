import Subcat from "../model/subcat.model.js";

export const createSubcat = async (req, res) => {
  try {
    const { name, description, imageUrl, catId } = req.body;
    const subcat = new Subcat({ name, description, imageUrl, catId });
    await subcat.save();
    res.status(201).json(subcat);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getAllSubcats = async (req, res) => {
  try {
    const filter = {};
    if (req.query.catId) {
      filter.catId = req.query.catId;
    }
    const subcats = await Subcat.find(filter).populate("catId", "name");
    res.status(200).json(subcats);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getSubcatById = async (req, res) => {
  try {
    const subcat = await Subcat.findById(req.params.id).populate("catId", "name");
    if (!subcat) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.status(200).json(subcat);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const updateSubcat = async (req, res) => {
  try {
    const { name, description, imageUrl, catId } = req.body;
    const subcat = await Subcat.findByIdAndUpdate(
      req.params.id,
      { name, description, imageUrl, catId },
      { new: true }
    );
    if (!subcat) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.status(200).json(subcat);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const deleteSubcat = async (req, res) => {
  try {
    const subcat = await Subcat.findByIdAndDelete(req.params.id);
    if (!subcat) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.status(200).json({ message: "Subcategory deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
