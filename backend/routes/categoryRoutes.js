const express = require("express");

const router = express.Router();

const validateCategory = require("../middleware/categoryValidation");


/*router.get("/", (req, res) => {
    res.json({
        message: "Get all categories"
    });
});

router.post("/", (req, res) => {
    res.json({
        message: "Create category"
    });
});
*/
const {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");

router.post("/", validateCategory,createCategory);

router.get("/", getCategories);

router.put("/:id", validateCategory,updateCategory);

router.delete("/:id", deleteCategory);


module.exports = router;