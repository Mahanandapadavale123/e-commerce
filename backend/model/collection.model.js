import mongoose from "mongoose";
const { Schema } = mongoose;

const collectionSchema = new Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    imageUrl: { type: String },
    subcatId: { type: Schema.Types.ObjectId, ref: 'Subcat', required: true }
})

const Collection = mongoose.model('Collection', collectionSchema);

export default Collection;