import mongoose from "mongoose";
const { Schema } = mongoose;

const catSchema = new Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    imageUrl: { type: String },
 
})

const Cat = mongoose.model('Cat', catSchema);

export default Cat;