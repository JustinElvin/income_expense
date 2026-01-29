const expenseRoute = require("express").Router();
const expenseController = require("../controllers/ExpenseController");

expenseRoute.get("/", expenseController.getExpenses);
expenseRoute.post("/", expenseController.addExpenses);
expenseRoute.delete("/:id", expenseController.deleteExpenses);
expenseRoute.put("/:id", expenseController.updateExpenses);

module.exports = expenseRoute;