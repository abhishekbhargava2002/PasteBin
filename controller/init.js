const Init = require("../model/init");

const createPaste = async (req, res) => {
  try {
    const { content, ttl_seconds, max_views } = req.body;

    if (!content) {
      return res.status(400).json({
        status: false,
        message: "content is missing",
      });
    }

    const expiresAt = ttl_seconds
      ? new Date(Date.now() + ttl_seconds * 1000)
      : null;

    const paste = await Init.create({
      content,
      expiresAt,
      max_views,
    });

    const url = `${req.protocol}://${req.get("host")}/api/p/${paste._id}`;

    res.status(201).json({
      status: true,
      id: paste._id,
      url,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      status: false,
      message: "Server Error",
    });
  }
};

const getPaste = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Id is required",
      });
    }

    const find = await Init.findById(id).select("-createdAt -updatedAt -__v");
    if (!find) {
      return res.status(404).json({
        status: false,
        message: "Id not found",
      });
    }

    res.status(200).json({
      status: true,
      data: find,
    });
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json({
      status: false,
      message: "Server Error",
    });
  }
};

const paste = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        status: false,
        message: "Id is required",
      });
    }

    const find = await Init.findById(id).select("-createdAt -updatedAt -__v");
    if (!find) {
      return res.status(404).json({
        status: false,
        message: "Id not found",
      });
    }

    res.status(200).json({
      status: true,
      data: find,
    });
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json({
      status: false,
      message: "Server Error",
    });
  }
};

/* ---------- UI ---------- */
const UIpaste = async (req, res) => {
  const paste = await Init.findById(req.params.id);
  if (!paste) return res.status(404).send("Paste not found");
  res.render("view", { paste });
};

const UIcreatePage = (req, res) => {
  res.render("create");
};

module.exports = { createPaste, getPaste, paste, UIpaste, UIcreatePage };
