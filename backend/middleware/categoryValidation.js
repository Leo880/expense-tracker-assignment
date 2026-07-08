const validateCategory = (req, res, next) => {

    const { name, monthlyBudget } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({
            message: "Category name is required"
        });
    }

    if (
        monthlyBudget !== undefined &&
        (isNaN(monthlyBudget) || Number(monthlyBudget) < 0)
    ) {
        return res.status(400).json({
            message: "Monthly budget cannot be negative"
        });
    }

    next();
};

module.exports = validateCategory;