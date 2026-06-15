const Transaction = require("../models/Transaction");
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

// Get all transactions
router.get("/", authMiddleware, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id }).select(
      "-userId -__v",
    );
    res.status(200).json({
      success: true,
      message: "Transactions retrieved successfully",
      transactions: transactions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error retrieving transactions",
      error,
    });
  }
});

// Add a new transaction
router.post("/", authMiddleware, async (req, res) => {
  const { title, amount, type, category } = req.body;

  try {
    const transaction = new Transaction({
      title,
      amount,
      type,
      category,
      userId: req.user.id,
    });
    await transaction.save();

    // Extract userId (assign to _ to discard) and __v, spread the rest into safeData
    const { userId: _, __v, ...safeData } = transaction.toObject();
    res.status(201).json({
      success: true,
      message: "Transaction added successfully",
      transaction: safeData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding transaction",
      error,
    });
  }
});

// Delete a transaction
router.delete("/:id", authMiddleware, async (req, res) => {
  const id = req.params.id;
  try {
    const transaction = await Transaction.findOne({
      _id: id,
      userId: req.user.id,
    });
    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found or unauthorized",
      });
    }

    await Transaction.findByIdAndDelete(id);

    // Extract userId (assign to _ to discard) and __v, spread the rest into safeData
    const { userId: _, __v, ...safeData } = transaction.toObject();
    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
      transaction: safeData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting transaction",
      error,
    });
  }
});

module.exports = router;
