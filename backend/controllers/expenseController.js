const prisma = require("../prismaClient");

// Create Expense
const createExpense = async (req, res) => {
    try {
        const { amount, description, categoryId, date } = req.body;

        // Validation
        /*if (amount === undefined || isNaN(amount) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than 0"
            });
        }

        if (!description || description.trim() === "") {
            return res.status(400).json({
                message: "Description is required"
            });
        }

        if (!categoryId) {
            return res.status(400).json({
                message: "Category is required"
            });
        }

        if (!date || isNaN(Date.parse(date))) {
            return res.status(400).json({
                message: "Invalid date"
            });
        }*/

        // Check if category exists
        const category = await prisma.category.findUnique({
            where: {
                id: Number(categoryId)
            }
        });

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        const expense = await prisma.expense.create({
            data: {
                amount: Number(amount),
                description: description.trim(),
                categoryId: Number(categoryId),
                date: new Date(date)
            },
            include: {
                category: true
            }
        });

        res.status(201).json(expense);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Expenses
const getExpenses = async (req, res) => {
    try {

        const { category, startDate, endDate, page } = req.query;

        const where = {};

            // Category filter
        /*if (category) {
            where.category = {
                name: category,
            };
        }*/

            if (category) {
             where.categoryId = Number(category);
            }

        // Date filter
        if (startDate || endDate) {
            where.date = {};

            if (startDate) {
                where.date.gte = new Date(startDate);
            }

            if (endDate) {
                where.date.lte = new Date(endDate);
            }
        }

        const pageSize = 5;

        const currentPage = Number(page) || 1;
        const totalExpenses = await prisma.expense.count({
            where,
        });

        const expenses = await prisma.expense.findMany({
            where,
            include: {
                category: true,
            },
            skip: (currentPage - 1) * pageSize,
            take: pageSize,
            orderBy: {
                date: "desc",
            },
        });

        res.json({
            expenses,
            totalExpenses,
        });


    } 
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Expense
const updateExpense = async (req, res) => {
    try {

        const expenseId = Number(req.params.id);

        const {
            amount,
            description,
            categoryId,
            date
        } = req.body;

        // Check expense exists
        const existingExpense = await prisma.expense.findUnique({
            where: {
                id: expenseId
            }
        });

        if (!existingExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }
        /*
        // Validate amount
        if (amount === undefined || isNaN(amount) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than 0"
            });
        }

        // Validate description
        if (!description || description.trim() === "") {
            return res.status(400).json({
                message: "Description is required"
            });
        }*/

        // Validate category
        const category = await prisma.category.findUnique({
            where: {
                id: Number(categoryId)
            }
        });

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }
        /*
        // Validate date
        if (!date || isNaN(Date.parse(date))) {
            return res.status(400).json({
                message: "Invalid date"
            });
        }*/

        // Update expense
        const updatedExpense = await prisma.expense.update({

            where: {
                id: expenseId
            },

            data: {
                amount: Number(amount),
                description: description.trim(),
                categoryId: Number(categoryId),
                date: new Date(date)
            },

            include: {
                category: true
            }

        });

        res.json(updatedExpense);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Delete Expense
const deleteExpense = async (req, res) => {
    try {

        const expenseId = Number(req.params.id);

        const expense = await prisma.expense.findUnique({
            where: {
                id: expenseId
            }
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        await prisma.expense.delete({
            where: {
                id: expenseId
            }
        });

        res.json({
            message: "Expense deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    createExpense,
    getExpenses,
    updateExpense,
    deleteExpense
};