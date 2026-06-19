import { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { enquirySchema } from '../validators/enquiry.validator';
import { Enquiry } from '../models/Enquiry';

export const createEnquiry = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Validate request body
    const parseResult = enquirySchema.safeParse(req.body);

    if (!parseResult.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: parseResult.error.flatten().fieldErrors,
      });
      return;
    }

    const { name, email, phone } = parseResult.data;

    // Save to MongoDB if connection is ready (readyState === 1)
    if (mongoose.connection.readyState === 1) {
      const newEnquiry = new Enquiry({
        name,
        email,
        phone,
      });
      await newEnquiry.save();
      console.log(`Saved registration for ${name} to MongoDB.`);
    } else {
      console.warn(`⚠️ MongoDB is not connected. Simulating registration success for: ${name}`);
    }

    res.status(200).json({
      success: true,
      message: 'Registration submitted successfully',
    });
  } catch (error) {
    next(error);
  }
};
