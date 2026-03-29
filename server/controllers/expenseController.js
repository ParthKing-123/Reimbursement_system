import Expense from '../models/Expense.js';

// @desc    Create new expense
// @route   POST /api/expenses
// @access  Private (Employee)
const createExpense = async (req, res) => {
  const { amount, category, date, description, status } = req.body;
  const receipt = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const expense = new Expense({
      employeeId: req.user._id,
      employeeName: req.user.name,
      amount,
      category,
      date,
      description,
      status: status || 'pending',
      receipt,
    });

    const createdExpense = await expense.save();
    req.app.get('io').emit('expenseDataChanged');
    res.status(201).json(createdExpense);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create expense', error: error.message });
  }
};

// @desc    Get expenses for user
// @route   GET /api/expenses/my
// @access  Private (Employee)
const getMyExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ employeeId: req.user._id }).sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all expenses
// @route   GET /api/expenses
// @access  Private (Manager/Admin)
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({}).sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update expense status (Approve/Reject)
// @route   PUT /api/expenses/:id/status
// @access  Private (Manager/Admin)
const updateExpenseStatus = async (req, res) => {
  const { status, comments, rejectionReason } = req.body;

  try {
    const expense = await Expense.findById(req.params.id);

    if (expense) {
      expense.status = status;
      expense.approvedBy = req.user._id;
      expense.approvedDate = Date.now();
      expense.comments = comments || expense.comments;
      expense.rejectionReason = rejectionReason || expense.rejectionReason;

      const updatedExpense = await expense.save();
      req.app.get('io').emit('expenseDataChanged');
      res.json(updatedExpense);
    } else {
      res.status(404).json({ message: 'Expense not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Bulk update expenses
// @route   PUT /api/expenses/bulk/status
// @access  Private (Manager/Admin)
const bulkUpdateExpenses = async (req, res) => {
  const { expenseIds, status, comments, rejectionReason } = req.body;

  try {
    const updateResult = await Expense.updateMany(
      { _id: { $in: expenseIds } },
      {
        $set: {
          status,
          approvedBy: req.user._id,
          approvedDate: Date.now(),
          comments,
          rejectionReason,
        },
      }
    );
    req.app.get('io').emit('expenseDataChanged');
    res.json({ message: `${updateResult.modifiedCount} expenses updated successfully` });
  } catch (error) {
    res.status(500).json({ message: 'Failed to bulk update expenses' });
  }
};

export { createExpense, getMyExpenses, getExpenses, updateExpenseStatus, bulkUpdateExpenses };
