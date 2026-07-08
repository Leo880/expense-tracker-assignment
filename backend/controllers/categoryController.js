const prisma = require("../prismaClient");

// Create Category
const createCategory = async (req, res) => {
    try {
        const { name, monthlyBudget } = req.body;

        /*
        // Validation
        if (!name || name.trim() === "") {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        if (
            monthlyBudget !== undefined &&
            (isNaN(monthlyBudget) || monthlyBudget < 0)
        ) {
            return res.status(400).json({
                message: "Monthly budget cannot be negative",
            });
        }*/

        const category = await prisma.category.create({
            data: {
                name: name.trim(),
                monthlyBudget,
            },
        });

        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Get All Categories
const getCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: {
                id: "asc",
            },
        });

        res.json(categories);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

// Update Category
const updateCategory = async (req, res) => {

    try {

        const categoryId = Number(req.params.id);

        const { name, monthlyBudget } = req.body;

        const existingCategory = await prisma.category.findUnique({
            where: {
                id: categoryId
            }
        });

        if (!existingCategory) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        /*if (!name || name.trim() === "") {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        if (monthlyBudget < 0) {
            return res.status(400).json({
                message: "Monthly budget cannot be negative"
            });
        }*/

        const category = await prisma.category.update({

            where: {
                id: categoryId
            },

            data: {
                name: name.trim(),
                monthlyBudget: Number(monthlyBudget)
            }

        });

        res.json(category);

    } catch (error) {

        if (error.code === "P2002") {
            return res.status(400).json({
                message: "Category already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });

    }

};


// Delete Category
const deleteCategory = async (req, res) => {

    try {

        const categoryId = Number(req.params.id);

        const category = await prisma.category.findUnique({

            where: {
                id: categoryId
            },

            include: {
                expenses: true
            }

        });

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        if (category.expenses.length > 0) {

            return res.status(400).json({
                message: "Cannot delete category because it contains expenses."
            });

        }

        await prisma.category.delete({

            where: {
                id: categoryId
            }

        });

        res.json({
            message: "Category deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
};