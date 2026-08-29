import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../services/api";

const BookOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [pickupAddress, setPickupAddress] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!pickupAddress.trim()) {
      return toast.error("Pickup address is required.");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("service", id);
      formData.append("quantity", quantity);
      formData.append("pickupAddress", pickupAddress);

      if (image) {
        formData.append("image", image);
      }

      await API.post("/orders", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Order placed successfully!");
      navigate("/orders");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to place order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-8 text-center text-3xl font-bold">
          Book Laundry Service
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quantity */}
          <div>
            <label className="mb-2 block font-medium">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          {/* Address */}
          <div>
            <label className="mb-2 block font-medium">
              Pickup Address
            </label>

            <textarea
              rows="4"
              value={pickupAddress}
              onChange={(e) =>
                setPickupAddress(e.target.value)
              }
              className="w-full rounded-lg border px-4 py-3"
              placeholder="Enter your complete pickup address"
            />
          </div>

          {/* Image */}
          <div>
            <label className="mb-2 block font-medium">
              Upload Garment Image (Optional)
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImage(e.target.files[0])
              }
              className="w-full rounded-lg border px-4 py-3"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookOrder;