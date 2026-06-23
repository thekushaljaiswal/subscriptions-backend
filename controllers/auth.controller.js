import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { JWT_SECRET, JWT_EXPIRES_IN } from '../config/env.js';

export const signUp = async (req, res, next) => {
    // 1. Create the session variable outside the block so finally{} can access it
    let session;

    try {
        const { name, email, password } = req.body;

        // Check if a user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            const error = new Error('User already exists');
            error.statusCode = 409;
            throw error;
        }

        // Initialize transaction if environment supports it
        session = await mongoose.startSession();
        session.startTransaction();

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user inside the transaction session
        const newUser = await User.create([{ name, email, password: hashedPassword }], { session });

        // Sign JWT Token
        const token = jwt.sign(
            { userId: newUser._id },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Commit all operations successfully
        await session.commitTransaction();

        // Send successful response
        return res.status(201).json({
            success: true,
            message: 'User created successfully.',
            data: {
                token,
                user: newUser,
            }
        });

    } catch (error) {
        // Rollback operations if something goes wrong
        if (session) await session.abortTransaction();
        next(error);
    } finally {
        // Always close the session to prevent memory leaks
        if (session) session.endSession();
    }
}

export const signIn = async (req, res, next) => {
    // Sign-in logic goes here
}

export const signOut = async (req, res, next) => {
    // Sign-out logic goes here
}