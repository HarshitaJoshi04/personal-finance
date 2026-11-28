import mongoose from 'mongoose';

// Expense Schema represents transaction records of user expenses
const expenseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Please add an expense amount'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        'Food',
        'Shopping',
        'Travel',
        'Rent',
        'Entertainment',
        'Bills',
        'Education',
        'Other',
      ],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
      trim: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;
