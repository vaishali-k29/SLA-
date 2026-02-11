const Grocery = require("../models/Grocery");

exports.saveOrUpdateGrocery = async (req, res) => {
  const { name, quantity, expiryDate, month } = req.body;

  try {
    const grocery = await Grocery.findOneAndUpdate(
      { name, month },
      {
        $set: {
          quantity,
          expiryDate
        }
      },
      { new: true, upsert: true }
    );

    res.status(200).json(grocery);
  } catch (error) {
    res.status(500).json({ message: "Save or Update failed" });
  }
};

exports.deleteGrocery = async (req, res) => {
  try {
    await Grocery.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};
