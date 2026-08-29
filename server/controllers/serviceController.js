import Service from "../models/Service.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// ==============================
// Upload Image to Cloudinary
// ==============================

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        resource_type: "auto",
      },
      (error, result) => {
        console.log("UPLOAD ERROR:", error);
        console.log("UPLOAD RESULT:", result);

        if (error) return reject(error);

        resolve(result);
      }
    ).end(buffer);
  });
};
// ==============================
// GET ALL SERVICES
// ==============================

export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      services,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// GET SINGLE SERVICE
// ==============================

export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// CREATE SERVICE
// ==============================

export const createService = async (req, res) => {
  try {
    let image = "";

    if (req.file) {
      console.log("Uploading image to Cloudinary...");

      const uploadedImage = await uploadToCloudinary(req.file.buffer);

      console.log(uploadedImage);

      image = uploadedImage.secure_url;
    }

    const service = await Service.create({
      title: req.body.title,
      description: req.body.description,
      price: Number(req.body.price),
      category: req.body.category,
      image,
    });

    res.status(201).json({
      success: true,
      service,
    });
  } catch (error) {
    console.log("CREATE SERVICE ERROR");

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// UPDATE SERVICE
// ==============================

export const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    service.title = req.body.title;
    service.description = req.body.description;
    service.price = Number(req.body.price);
    service.category = req.body.category;

    if (req.file) {
      const uploadedImage = await uploadToCloudinary(req.file.buffer);

      service.image = uploadedImage.secure_url;
    }

    await service.save();

    res.status(200).json({
      success: true,
      service,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// DELETE SERVICE
// ==============================

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    await service.deleteOne();

    res.status(200).json({
      success: true,
      message: "Service deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};