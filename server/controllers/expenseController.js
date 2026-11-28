import Expense from '../models/Expense.js';

// @desc    Get all expenses for logged-in user
// @route   GET /expenses
// @access  Private
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Add a new expense
// @route   POST /expenses
// @access  Private
export const addExpense = async (req, res) => {
  const { amount, category, description, date } = req.body;

  try {
    // Validate inputs
    if (!amount || !category || !description) {
      return res.status(400).json({ message: 'Please provide amount, category, and description' });
    }

    const expense = new Expense({
      userId: req.user._id,
      amount: Number(amount),
      category,
      description,
      date: date || Date.now(),
    });

    const savedExpense = await expense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    console.error('Add expense error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Update an existing expense record
// @route   PUT /expenses/:id
// @access  Private
export const updateExpense = async (req, res) => {
  const { amount, category, description, date } = req.body;

  try {
    let expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense record not found' });
    }

    // Verify ownership
    if (expense.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this record' });
    }

    // Update properties
    expense.amount = amount !== undefined ? Number(amount) : expense.amount;
    expense.category = category || expense.category;
    expense.description = description || expense.description;
    expense.date = date || expense.date;

    const updatedExpense = await expense.save();
    res.json(updatedExpense);
  } catch (error) {
    console.error('Update expense error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Delete an expense record
// @route   DELETE /expenses/:id
// @access  Private
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense record not found' });
    }

    // Verify ownership
    if (expense.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this record' });
    }

    await expense.deleteOne();
    res.json({ message: 'Expense record removed' });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};
