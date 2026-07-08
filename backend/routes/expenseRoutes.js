const express = require("express");

const router = express.Router();

const validateExpense = require("../middleware/expenseValidation");

const {
    createExpense,
    getExpenses,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

router.post("/",validateExpense ,createExpense);

router.get("/", getExpenses);

router.put("/:id", validateExpense,updateExpense);

router.delete("/:id", deleteExpense);

module.exports = router;