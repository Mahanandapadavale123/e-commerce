import mongoose  from "mongoose";

const { Schema } = mongoose;

const subcatSchema = new Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    imageUrl: { type: String },
    catId: { type: Schema.Types.ObjectId, ref: 'Cat', required: true }
})

const Subcat = mongoose.model('Subcat', subcatSchema);

export default Subcat;