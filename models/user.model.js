import mongoose from "mongoose";

// 1. Define the blueprint (Schema) with the necessary fields
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User name is required'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'User email is required'],
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, 'User password is required'],
        minLength: 6,
    }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt fields

// 2. Compile the schema into a Mongoose model
const User = mongoose.model('User', userSchema);

// 3. Export the model as a default export
export default User;