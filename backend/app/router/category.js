const expressAsyncHandler = require("express-async-handler");
const {
  CategoryController,
} = require("../http/controllers/category.controller");

const router = require("express").Router();

router.get(
  "/list",
  expressAsyncHandler(CategoryController.getListOfCategories)
);

router.get("/:id", expressAsyncHandler(CategoryController.getCategoryById));

// POST اضافه کردن دسته‌بندی جدید
router.post("/add", expressAsyncHandler(CategoryController.addNewCategory));

// PATCH ویرایش دسته‌بندی
router.patch(
  "/update/:id",
  expressAsyncHandler(CategoryController.updateCategory)
);

// DELETE حذف دسته‌بندی
router.delete("/:id", expressAsyncHandler(CategoryController.removeCategory));

module.exports = {
  categoryRoutes: router,
};
