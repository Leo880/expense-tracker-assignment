const prisma = require("../prismaClient");

/*const getSummary = async (req, res) => {
  try {

    // Fetch all categories with their expenses
    const categories = await prisma.category.findMany({
      include: {
        expenses: true,
      },
    });

    const summary = categories.map(category => {

      const totalSpent = category.expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
      );

      const remaining = category.monthlyBudget - totalSpent;

      return {
        category: category.name,
        budget: category.monthlyBudget,
        totalSpent,
        remaining,
        overBudget: totalSpent > category.monthlyBudget,
      };
    });

    res.json(summary);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};*/

const getSummary = async (req, res) => {
    try {

        // SQL Aggregation
        const expenseSummary = await prisma.expense.groupBy({
            by: ["categoryId"],

            _sum: {
                amount: true
            }
        });

        // Get all categories
        const categories = await prisma.category.findMany();

        const summary = categories.map(category => {

            const expense = expenseSummary.find(
                e => e.categoryId === category.id
            );

            const totalSpent = expense?._sum.amount || 0;

            const budget = category.monthlyBudget || 0;

            return {

                category: category.name,

                budget,

                totalSpent,

                remaining: budget - totalSpent,

                overBudget: totalSpent > budget

            };

        });

        res.json(summary);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
  getSummary,
};