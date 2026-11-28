import Income from '../models/Income.js';

// @desc    Get all incomes for logged-in user
// @route   GET /income
// @access  Private
export const getIncomes = async (req, res) => {
  try {
    // Find all income items corresponding to logged-in user sorted by date descending
    const incomes = await Income.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  } catch (error) {
    console.error('Get incomes error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Add a new income
// @route   POST /income
// @access  Private
export const addIncome = async (req, res) => {
  const { amount, source, date } = req.body;

  try {
    // Validate inputs
    if (!amount || !source) {
      return res.status(400).json({ message: 'Please provide amount and source' });
    }

    const income = new Income({
      userId: req.user._id,
      amount: Number(amount),
      source,
      date: date || Date.now(),
    });

    const savedIncome = await income.save();
    res.status(201).json(savedIncome);
  } catch (error) {
    console.error('Add income error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Update an existing income record
// @route   PUT /income/:id
// @access  Private
export const updateIncome = async (req, res) => {
  const { amount, source, date } = req.body;

  try {
    let income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ message: 'Income record not found' });
    }

    // Verify ownership
    if (income.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to update this record' });
    }

    // Update properties
    income.amount = amount !== undefined ? Number(amount) : income.amount;
    income.source = source || income.source;
    income.date = date || income.date;

    const updatedIncome = await income.save();
    res.json(updatedIncome);
  } catch (error) {
    console.error('Update income error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Delete an income record
// @route   DELETE /income/:id
// @access  Private
export const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findById(req.params.id);

    if (!income) {
      return res.status(404).json({ message: 'Income record not found' });
    }

    // Verify ownership
    if (income.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this record' });
    }

    await income.deleteOne();
    res.json({ message: 'Income record removed' });
  } catch (error) {
    console.error('Delete income error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};
