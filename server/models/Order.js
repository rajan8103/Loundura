import mongoose from "mongoose";

// ==========================================
// ORDER ITEM SCHEMA
// ==========================================
const orderItemSchema = new mongoose.Schema(
  {
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    name: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
    },
    totalPrice: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false,
  }
);

// ==========================================
// PICKUP ADDRESS SCHEMA (NEW)
// ==========================================
const pickupAddressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      default: "",
    },
    phoneNumber: {
      type: String,
      default: "",
    },
    houseNo: {
      type: String,
      default: "",
    },
    street: {
      type: String,
      default: "",
    },
    landmark: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      default: "",
    },
    state: {
      type: String,
      default: "",
    },
    pincode: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  }
);

// ==========================================
// PICKUP LOCATION SCHEMA (NEW)
// ==========================================
const pickupLocationSchema = new mongoose.Schema(
  {
    latitude: {
      type: Number,
      default: null,
    },
    longitude: {
      type: Number,
      default: null,
    },
  },
  {
    _id: false,
  }
);

// ==========================================
// MAIN ORDER SCHEMA
// ==========================================
const orderSchema = new mongoose.Schema(
  {
    // Customer
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Multiple Services
    items: {
      type: [orderItemSchema],
      required: true,
      default: [],
    },

    // Total
    totalPrice: {
      type: Number,
      required: true,
      default: 0,
    },

    totalAmount: {
      type: Number,
      default: 0,
    },

    // ===== PICKUP ADDRESS (NEW - Object) =====
    pickupAddress: {
      type: pickupAddressSchema,
      default: () => ({}),
    },

    // ===== PICKUP LOCATION (NEW - Object) =====
    pickupLocation: {
      type: pickupLocationSchema,
      default: () => ({}),
    },

    // Pickup Details (Keep for backward compatibility)
    pickupDate: {
      type: String,
      default: "",
    },

    pickupTime: {
      type: String,
      default: "",
    },

    instructions: {
      type: String,
      default: "",
    },

    // Clothes Image
    clothesImage: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Picked Up",
        "Washing",
        "Ironing",
        "Out For Delivery",
        "Delivered",
        "Cancelled"
      ],
      default: "Pending",
    },

    // Payment
    paymentMethod: {
      type: String,
      enum: ["cash", "online"],
      default: "cash",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },

    // Cancellation
    cancelledAt: {
      type: Date,
      default: null,
    },

    cancelledReason: {
      type: String,
      default: "",
    },

    cancelledBy: {
      type: String,
      enum: ["user", "admin", "system"],
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// ==========================================
// VIRTUAL PROPERTIES
// ==========================================

// Check if order is cancellable
orderSchema.virtual("isCancellable").get(function () {
  return this.status === "Pending" || this.status === "Confirmed";
});

// ==========================================
// INSTANCE METHODS
// ==========================================

// Cancel order
orderSchema.methods.cancelOrder = function (reason = "", cancelledBy = "user") {
  if (!this.isCancellable) {
    throw new Error("Order cannot be cancelled at this stage");
  }

  this.status = "Cancelled";
  this.cancelledAt = new Date();
  this.cancelledReason = reason;
  this.cancelledBy = cancelledBy;
  
  return this.save();
};

// Update order status
orderSchema.methods.updateStatus = function (newStatus) {
  const validStatuses = [
    "Pending",
    "Confirmed",
    "Picked Up",
    "Washing",
    "Ironing",
    "Out For Delivery",
    "Delivered",
    "Cancelled"
  ];

  if (!validStatuses.includes(newStatus)) {
    throw new Error("Invalid status");
  }

  if (this.status === "Cancelled") {
    throw new Error("Cannot update status of cancelled order");
  }

  this.status = newStatus;
  return this.save();
};

const Order = mongoose.model("Order", orderSchema);

export default Order;