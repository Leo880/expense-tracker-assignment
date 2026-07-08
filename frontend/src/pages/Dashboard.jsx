import { useEffect, useState } from "react";
import api from "../api/api";

import CategoryForm from "../components/CategoryForm";
import CategoryList from "../components/CategoryList";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";


function Dashboard() {

    const [categories, setCategories] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [editingExpense, setEditingExpense] = useState(null);
    const [editingCategory, setEditingCategory] = useState(null);
    const [summary, setSummary] = useState([]);

    const [filterCategory, setFilterCategory] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [page, setPage] = useState(1);
    const [totalExpenses, setTotalExpenses] = useState(0);

    const pageSize = 5;

    const totalPages = Math.ceil(totalExpenses / pageSize);

    const loadCategories = async () => {
        try {
            const response = await api.get("/categories");
            setCategories(response.data);
        }
        catch (error) {
            console.error(error);
        }
    };

    

    const loadExpenses = async () => {
    try {
      //const response = await api.get("/expenses");
      const response = await api.get("/expenses", {
        params: {
            category: filterCategory,
            startDate,
            endDate ,
            page,
        },
    });
      setExpenses(response.data.expenses);
      setTotalExpenses(response.data.totalExpenses);
    } catch (error) {
      console.error(error);
    }
  };

  const loadSummary = async () => {
  try {
    const response = await api.get("/summary");
    setSummary(response.data);
  } catch (error) {
    console.error(error);
  }
};

    useEffect(() => {
        const fetchCategories = async () => {
            await loadCategories();
        };

        const fetchSummary = async () => {
             await loadSummary();
        };
        
        fetchCategories();
        fetchSummary();
        
    },[]);

    useEffect(()=>{
        const fetchExpenses=async()=>{
            await loadExpenses();
        };
        fetchExpenses();
    },[filterCategory, startDate, endDate, page]);

    

    const addCategory = async (category) => {
        try {

            await api.post("/categories", category);

            loadCategories();

        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const addExpense = async (expense) => {
    try {
      await api.post("/expenses", expense);
      await loadExpenses();
    } catch (error) {
      alert(error.response?.data?.message || "Error adding expense");
    }    
  };

  const deleteExpense = async (id) => {
  try {
    await api.delete(`/expenses/${id}`);
    await loadExpenses();
  } catch (error) {
    alert(error.response?.data?.message || "Error deleting expense");
  }
};

    return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <h2>Summary</h2>

<table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
  <thead>
    <tr>
      <th>Category</th>
      <th>Budget</th>
      <th>Spent</th>
      <th>Status</th>
    </tr>
  </thead>

  <tbody>
    {summary.map((item) => (
      <tr key={item.category}>
        <td>{item.category}</td>
        <td>₹{item.budget}</td>
        <td>₹{item.totalSpent}</td>

        <td
          style={{
            color: item.overBudget ? "red" : "green",
            fontWeight: "bold",
          }}
        >
          {item.overBudget ? "🔴 Over Budget" : "🟢 Within Budget"}
        </td>
      </tr>
    ))}
  </tbody>
</table>

<hr style={{ margin: "30px 0" }} />

<hr style={{ margin: "30px 0" }} />

      {/* Categories */}
      <CategoryForm onAdd={addCategory} editingCategory={editingCategory}
        setEditingCategory={setEditingCategory}
        refreshCategories={loadCategories}/>
      <CategoryList categories={categories} onEditCategory={setEditingCategory}/>

      <hr style={{ margin: "30px 0" }} />

      {/* Expenses */}
      <ExpenseForm
        categories={categories}
        onAdd={addExpense}
        editingExpense={editingExpense}
        setEditingExpense={setEditingExpense}
        refreshExpenses={loadExpenses}
      />

      <h2>Expenses</h2>

<div>
  <select
    value={filterCategory}
    onChange={(e) => setFilterCategory(e.target.value)}
  >
    <option value="">All Categories</option>

    {categories.map((category) => (
      <option key={category.id} value={category.id}>
        {category.name}
      </option>
    ))}
  </select>

  <input
    type="date"
    value={startDate}
    onChange={(e) => setStartDate(e.target.value)}
  />

  <input
    type="date"
    value={endDate}
    onChange={(e) => setEndDate(e.target.value)}
  />

  <button onClick={loadExpenses}>
    Search
  </button>
</div>

    <div style={{ marginTop: "20px" }}>
    <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
    >
        Previous
    </button>

    <span style={{ margin: "0 15px" }}>
        Page {page} of {totalPages || 1}
    </span>

    <button
        disabled={page === totalPages || totalPages === 0}
        onClick={() => setPage(page + 1)}
    >
        Next
    </button>
</div>

      <ExpenseList expenses={expenses} onDelete={deleteExpense} onEditExpense={setEditingExpense}/>
    </div>
  );
}

export default Dashboard;