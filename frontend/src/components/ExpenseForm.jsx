import { useState } from "react";

function ExpenseForm({ categories, onAdd }) {
  const [expense, setExpense] = useState({
    amount: "",
    description: "",
    categoryId: "",
    date: "",
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      ...expense,
      amount: Number(expense.amount),
      categoryId: Number(expense.categoryId),
    });

    setExpense({
      amount: "",
      description: "",
      categoryId: "",
      date: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Expense</h2>

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="description"
        placeholder="Description"
        value={expense.description}
        onChange={handleChange}
      />

      <br /><br />

      <select
        name="categoryId"
        value={expense.categoryId}
        onChange={handleChange}
      >
        <option value="">Select Category</option>

        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        type="date"
        name="date"
        value={expense.date}
        onChange={handleChange}
      />

      <br /><br />

      <button>Add Expense</button>
    </form>
  );
}

export default ExpenseForm;