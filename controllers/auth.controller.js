import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import User from "../models/user.model.js";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";

// ------------------- SIGN UP -------------------
export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession(); 
    session.startTransaction(); 

    try {
        const { name, email, password } = req.body; 
        console.log(`name: ${name}\n email: ${email}, password: ${password}`);

        // Check if user exists
        const existingUser = await User.findOne({ email }); 
        if (existingUser) {
            const error = new Error('User already exists'); 
            error.statusCode = 409; 
            throw error;    
        } 

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt); 

        // Create user
        const newUsers = await User.create([{
            name,
            email,
            password: hashedPassword
        }], { session }); 

        // Create JWT
        const token = jwt.sign(
            { userId: newUsers[0]._id, email: newUsers[0].email },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        await session.commitTransaction(); 
        session.endSession(); 

        // Set HttpOnly cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict',
            maxAge: 3600 * 1000 // Convert seconds to ms
        });

        res.status(201).json({
            success: true, 
            message: 'User created successfully', 
            data: { user: newUsers[0] }
        });

    } catch (error) {
        await session.abortTransaction(); 
        session.endSession(); 
        next(error);
    }
};

// ------------------- SIGN IN -------------------
export const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            const error = new Error("User not found");
            error.statusCode = 404;
            throw error;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            const error = new Error("Invalid password");
            error.statusCode = 401;
            throw error;
        }

        // Create JWT
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN }
        );

        // Set HttpOnly cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict',
            maxAge: 3600 * 1000
        });

        res.status(200).json({
            success: true,
            message: 'Signed in successfully',
            data: { user }
        });

    } catch (error) {
        next(error);
    }
};

// ------------------- SIGN OUT -------------------
export const signOut = async (req, res, next) => {
    try {
        // Clear the token cookie
        res.cookie('token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'Strict',
            expires: new Date(0) // Immediately expire
        });

        res.status(200).json({
            success: true,
            message: 'Signed out successfully'
        });
    } catch (error) {
        next(error);
    }
};
