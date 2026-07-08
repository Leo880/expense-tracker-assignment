function CategoryList({ categories,onEditCategory }) {
    return (
        <div>
            <h3>Categories</h3>

            <ul>
                {categories.map((category) => (
                    <li key={category.id}>
                        <strong>{category.name}</strong> —
                        Budget ₹{category.monthlyBudget}

                        <button style={{ marginLeft: "10px" }}
                            onClick={() => onEditCategory(category)}>
                            Edit
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CategoryList;