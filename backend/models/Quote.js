import mongoose from "mongoose";

const QuoteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 120 },
    phone: { type: String, maxlength: 40 },
    email: { type: String, maxlength: 200 },
    service: { type: String, maxlength: 40 },
    message: { type: String, required: true, maxlength: 4000 },
    emailed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Quote", QuoteSchema);
