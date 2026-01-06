import mongoose, { Schema } from "mongoose";

const ProductSchema = new Schema(
  {
    // basic identity
    name: {
      type: String,
      required: true,
      trim: true
    },

    // grouping
    category: {
      type: String,
      required: true,
      index: true
    },

    productType: {
      type: String,
      required: true,
      index: true
    },

    // 🔥 THIS IS THE CORE
    // Any attribute can come here and later become a filter
    attributes: {
      type: Map,
      of: Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

// Index for fast filtering on dynamic attributes
ProductSchema.index({ "attributes.$**": 1 });

export const Product = mongoose.model("Product", ProductSchema);
