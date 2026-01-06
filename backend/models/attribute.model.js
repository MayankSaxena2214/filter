import mongoose, { Schema } from "mongoose";

const AttributeSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    label: {
      type: String,
      required: true
    },

    dataType: {
      type: String,
      enum: ["string", "number", "boolean"],
      required: true
    }
  },
  { timestamps: true }
);

export const Attribute = mongoose.model("Attribute", AttributeSchema);
