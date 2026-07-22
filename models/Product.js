import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    lot: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    description: { type: String, required: true },
    origin: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

// Lets the frontend keep using `id` instead of Mongo's `_id`.
productSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
