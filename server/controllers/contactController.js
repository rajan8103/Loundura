// backend/controllers/contactController.js
import Contact from "../models/Contact.js";

// ==========================================
// SUBMIT CONTACT FORM
// ==========================================
export const submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required.",
      });
    }

    const contact = await Contact.create({
      user: req.user?._id || null,
      name,
      email,
      phone: phone || "",
      subject: subject || "General Inquiry",
      message,
      ipAddress: req.ip || "",
      userAgent: req.headers["user-agent"] || "",
    });

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      contact,
    });
  } catch (error) {
    console.error("Submit Contact Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to send message.",
    });
  }
};

// ==========================================
// GET ALL CONTACTS (ADMIN)
// ==========================================
export const getAllContacts = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const { status, page = 1, limit = 20 } = req.query;

    let query = {};
    if (status && status !== "all") {
      query.status = status;
    }

    const contacts = await Contact.find(query)
      .populate("user", "name email")
      .populate("respondedBy", "name email")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      contacts,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get All Contacts Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET CONTACT STATS (ADMIN)
// ==========================================
export const getContactStats = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const total = await Contact.countDocuments();
    const newMessages = await Contact.countDocuments({ status: "new" });
    const readMessages = await Contact.countDocuments({ status: "read" });
    const repliedMessages = await Contact.countDocuments({ status: "replied" });
    const resolvedMessages = await Contact.countDocuments({ status: "resolved" });

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentTrend = await Contact.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      stats: {
        total,
        newMessages,
        readMessages,
        repliedMessages,
        resolvedMessages,
        recentTrend,
      },
    });
  } catch (error) {
    console.error("Get Contact Stats Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET SINGLE CONTACT (ADMIN)
// ==========================================
export const getContactById = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const contact = await Contact.findById(req.params.id)
      .populate("user", "name email phoneNumber")
      .populate("respondedBy", "name email");

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    if (contact.status === "new") {
      contact.status = "read";
      await contact.save();
    }

    res.json({
      success: true,
      contact,
    });
  } catch (error) {
    console.error("Get Contact By ID Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE CONTACT STATUS (ADMIN)
// ==========================================
export const updateContactStatus = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const { status, adminResponse } = req.body;
    const { id } = req.params;

    const validStatuses = ["new", "read", "replied", "resolved"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status.",
      });
    }

    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    contact.status = status;

    if (adminResponse) {
      contact.adminResponse = adminResponse;
    }

    if (status === "replied" || status === "resolved") {
      contact.respondedAt = new Date();
      contact.respondedBy = req.user._id;
    }

    await contact.save();

    res.json({
      success: true,
      message: "Contact status updated successfully",
      contact,
    });
  } catch (error) {
    console.error("Update Contact Status Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// DELETE CONTACT (ADMIN)
// ==========================================
export const deleteContact = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found.",
      });
    }

    await contact.deleteOne();

    res.json({
      success: true,
      message: "Contact message deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Contact Error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};