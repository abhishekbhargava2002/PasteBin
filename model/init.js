const mongoose = require("mongoose");

const pasteSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
    max_views: {
      type: Number,
      min: 1,
      default: null,
    },
    views: {
      type: Number,
      default: 0,
    },
    url: {
        type: String,
    }
  },
  { timestamps: true }
);

// TTL index (MongoDB auto-deletes after expiresAt)
pasteSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model("Paste", pasteSchema);
