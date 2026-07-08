import { useState,useEffect  } from "react";
import api from "../api/api";

function CategoryForm({ onAdd,editingCategory,
  setEditingCategory,
  refreshCategories }) {
    const [name, setName] = useState("");
    const [monthlyBudget, setMonthlyBudget] = useState("");

    useEffect(() => {
  if (editingCategory) {
    setName(editingCategory.name);
    setMonthlyBudget(editingCategory.monthlyBudget);
  }
}, [editingCategory]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editingCategory) {
            await api.put(`/categories/${editingCategory.id}`, {
                name,
                monthlyBudget: Number(monthlyBudget),
            });

            refreshCategories();
            setEditingCategory(null);
        } else {
            await onAdd({
                name,
                monthlyBudget: Number(monthlyBudget),
            });
        }

        setName("");
        setMonthlyBudget("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
            <h3>Add Category</h3>

            <input
                type="text"
                placeholder="Category Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <br /><br />

            <input
                type="number"
                placeholder="Monthly Budget"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(e.target.value)}
                required
            />

            <br /><br />

            <button type="submit">
                {editingCategory ? "Update Category" : "Add Category"}
            </button>
        </form>
    );
}

export default CategoryForm;