/*function ExpenseList({ expenses,onDelete,onEditExpense }) {
  return (
    <>
      

      <table>
        {expenses.map((expense) => (
          <li key={expense.id}>
            ₹{expense.amount} | {expense.description} |{" "}
            {expense.category.name} |{" "}
            {expense.date.substring(0, 10)}

            <button style={{ marginLeft: "10px" }} 
            onClick={() => onEditExpense(expense)}>
            Edit
            </button>

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => onDelete(expense.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </table>
    </>
  );
}*/

function ExpenseList({ expenses, onDelete, onEditExpense }) {
  return (
    <table
      border="1"
      cellPadding="10"
      style={{ borderCollapse: "collapse", width: "100%" }}
    >
      <thead>
        <tr>
          <th>Amount</th>
          <th>Description</th>
          <th>Category</th>
          <th>Date</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((expense) => (
          <tr key={expense.id}>
            <td>₹{expense.amount}</td>

            <td>{expense.description}</td>

            <td>{expense.category.name}</td>

            <td>{expense.date.substring(0, 10)}</td>

            <td>
              <button onClick={() => onEditExpense(expense)}>
                Edit
              </button>
            </td>

            <td>
              <button onClick={() => onDelete(expense.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseList;