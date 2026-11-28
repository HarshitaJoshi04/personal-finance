import User from '../models/User.js';

// @desc    Get user's monthly budget limit
// @route   GET /budget
// @access  Private
export const getBudget = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ monthlyBudget: user.monthlyBudget });
  } catch (error) {
    console.error('Get budget error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};

// @desc    Update user's monthly budget limit
// @route   PUT /budget
// @access  Private
export const updateBudget = async (req, res) => {
  const { monthlyBudget } = req.body;

  try {
    if (monthlyBudget === undefined) {
      return res.status(400).json({ message: 'Please provide a monthly budget value' });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.monthlyBudget = Number(monthlyBudget);
    await user.save();

    res.json({ 
      message: 'Budget updated successfully',
      monthlyBudget: user.monthlyBudget 
    });
  } catch (error) {
    console.error('Update budget error:', error);
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
};
