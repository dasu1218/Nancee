const Return = require("../Models/ReturnModel");
const { cloudinary } = require("../upload");

// GET all returns
exports.getAllReturns = async (req, res) => {
  try {
    const returns = await Return.find();
    res.status(200).json({ returns });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching returns" });
  }
};

// GET by ID
exports.getReturnById = async (req, res) => {
  try {
    const ret = await Return.findById(req.params.id);
    if (!ret) return res.status(404).json({ message: "Return not found" });
    res.status(200).json({ ret });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching return" });
  }
};

// CREATE
exports.addReturn = async (req, res) => {
  try {
    const { name, description, quantity, refundAmount } = req.body;

    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map((file) => ({
        url: file.path,
        public_id: file.filename,
      }));
    }

    const ret = new Return({ name, description, quantity, refundAmount, images });
    await ret.save();
    res.status(201).json({ ret });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding return" });
  }
};

// UPDATE
exports.updateReturn = async (req, res) => {
  try {
    const { name, description, quantity, refundAmount } = req.body;

    const ret = await Return.findById(req.params.id);
    if (!ret) return res.status(404).json({ message: "Return not found" });

    ret.name = name || ret.name;
    ret.description = description || ret.description;
    ret.quantity = quantity || ret.quantity;
    ret.refundAmount = refundAmount || ret.refundAmount;

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        url: file.path,
        public_id: file.filename,
      }));
      ret.images = ret.images.concat(newImages);
    }

    await ret.save();
    res.status(200).json({ ret });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating return" });
  }
};

// DELETE
exports.deleteReturn = async (req, res) => {
  try {
    const ret = await Return.findById(req.params.id);
    if (!ret) return res.status(404).json({ message: "Return not found" });

    if (ret.images && ret.images.length > 0) {
      for (const img of ret.images) {
        await cloudinary.uploader.destroy(img.public_id);
      }
    }

    await Return.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Return deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting return" });
  }
};
