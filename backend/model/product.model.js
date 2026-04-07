import mongoose from "mongoose";
const { Schema } = mongoose;

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String },
    catId: { type: Schema.Types.ObjectId, ref: "Cat", required: true },
    subcatId: { type: Schema.Types.ObjectId, ref: "Subcat" },
    collectionId: { type: Schema.Types.ObjectId, ref: "Collection" },
    stock: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
