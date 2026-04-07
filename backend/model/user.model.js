import mongoose from "mongoose";
import { Schema } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new Schema({
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    username: { type: String, required: true,  },
    password: { type: String, required: true ,unique: true},
    email: { type: String, required: true , unique: true},

    cartItems: [{
        productId: { type: Schema.Types.ObjectId, ref: 'Product' },
        quantity: { type: Number, default: 1 }
    }],
    wishlist: [{ type: Schema.Types.ObjectId, ref: 'Product' }],

},

{ 
    timestamps: true
}

);


// Hash password before saving

userSchema.pre('save', async function () {  

    if (!this.isModified('password')) {
        return;
    } 
    try{  
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  
    } catch (err) {
        throw err;
    }
});


userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User= mongoose.model('User', userSchema);

export default User;


