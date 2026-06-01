import { validationResult } from 'express-validator';
import Package from '../models/Package.js';

export const getAllPackages = async (req, res, next) => {
  try {
    const { category, page = 1, limit = 10 } = req.query;

    const filter = { isActive: true };
    if (category) filter.category = category;

    const skip = (page - 1) * limit;
    const packages = await Package.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Package.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / limit),
      packages
    });
  } catch (err) {
    next(err);
  }
};

export const getPackageById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const pkg = await Package.findById(id);

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    res.status(200).json({
      success: true,
      package: pkg
    });
  } catch (err) {
    next(err);
  }
};

export const createPackage = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { title, category, destination, duration, priceFrom, description, highlights, includes, images } = req.body;

    const pkg = new Package({
      title,
      category,
      destination,
      duration,
      priceFrom,
      description,
      highlights: highlights || [],
      includes: includes || [],
      images: images || []
    });

    await pkg.save();

    res.status(201).json({
      success: true,
      message: 'Package created successfully',
      package: pkg
    });
  } catch (err) {
    next(err);
  }
};

export const updatePackage = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const pkg = await Package.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Package updated successfully',
      package: pkg
    });
  } catch (err) {
    next(err);
  }
};

export const deletePackage = async (req, res, next) => {
  try {
    const { id } = req.params;

    const pkg = await Package.findByIdAndDelete(id);

    if (!pkg) {
      return res.status(404).json({
        success: false,
        message: 'Package not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Package deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};
