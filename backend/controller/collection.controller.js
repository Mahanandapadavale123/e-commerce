import Collection from "../model/collection.model.js";

export const createCollection = async (req, res) => {
  try {
    const { name, description, imageUrl, subcatId } = req.body;
    const collection = new Collection({ name, description, imageUrl, subcatId });
    await collection.save();
    res.status(201).json(collection);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getAllCollections = async (req, res) => {
  try {
    const filter = {};
    if (req.query.subcatId) {
      filter.subcatId = req.query.subcatId;
    }
    const collections = await Collection.find(filter).populate("subcatId", "name");
    res.status(200).json(collections);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const getCollectionById = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id).populate("subcatId", "name");
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }
    res.status(200).json(collection);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const updateCollection = async (req, res) => {
  try {
    const { name, description, imageUrl, subcatId } = req.body;
    const collection = await Collection.findByIdAndUpdate(
      req.params.id,
      { name, description, imageUrl, subcatId },
      { new: true }
    );
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }
    res.status(200).json(collection);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

export const deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findByIdAndDelete(req.params.id);
    if (!collection) {
      return res.status(404).json({ message: "Collection not found" });
    }
    res.status(200).json({ message: "Collection deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};
