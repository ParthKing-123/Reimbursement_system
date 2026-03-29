import express from 'express';
import { protect, managerOrAdmin } from '../middleware/authMiddleware.js';
import { createExpense, getMyExpenses, getExpenses, updateExpenseStatus, bulkUpdateExpenses } from '../controllers/expenseController.js';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Setup Multer for file uploads
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png|pdf/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Images and PDFs only!'));
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

router.route('/')
  .post(protect, upload.single('receipt'), createExpense)
  .get(protect, managerOrAdmin, getExpenses);

router.route('/my').get(protect, getMyExpenses);

router.route('/bulk/status').put(protect, managerOrAdmin, bulkUpdateExpenses);
router.route('/:id/status').put(protect, managerOrAdmin, updateExpenseStatus);

export default router;
