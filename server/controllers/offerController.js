import Offer from "../models/Offer.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// =========================
// Upload Image To Cloudinary
// =========================

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "laundora/offers",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
};

// =========================
// GET ALL OFFERS
// =========================

export const getOffers = async (req, res) => {
  try {
    const offers = await Offer.find().sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      offers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// CREATE OFFER
// =========================

export const createOffer = async (req, res) => {
  try {
    let image = "";

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      image = result.secure_url;
    }

    const offer = await Offer.create({
      title: req.body.title,
      description: req.body.description,
      discount: req.body.discount,
      image,
    });

    res.status(201).json({
      success: true,
      offer,
    });
  } catch (error) {
    console.log("CREATE OFFER ERROR");
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// UPDATE OFFER
// =========================

export const updateOffer = async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found",
      });
    }

    offer.title = req.body.title;
    offer.description = req.body.description;
    offer.discount = req.body.discount;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      offer.image = result.secure_url;
    }

    await offer.save();

    res.json({
      success: true,
      offer,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// DELETE OFFER
// =========================

export const deleteOffer = async (req, res) => {
  try {
    const offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found",
      });
    }

    await offer.deleteOne();

    res.json({
      success: true,
      message: "Offer Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};