import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    description: String,
    category: {
      type: String,
      required: true,
      enum: ["Appetizer", "Main Course", "Dessert", "Beverage"]
    },
    price: { type: Number, required: true },
    ingredients: [String],
    isAvailable: { type: Boolean, default: true },
    preparationTime: Number,
    imageUrl: String
  },
  { timestamps: true }
);

// text search
menuItemSchema.index({ name: "text", ingredients: "text" });

export default mongoose.model("MenuItem", menuItemSchema);
