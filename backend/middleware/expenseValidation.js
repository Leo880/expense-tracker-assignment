const validateExpense = (req, res, next) => {

    const {
        amount,
        description,
        categoryId,
        date
    } = req.body;

    if (amount === undefined || isNaN(amount) || Number(amount) <= 0) {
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
    }

    next();
};

module.exports = validateExpense;