const incomeRoute = require("express").Router();
const incomeController = require("../controllers/IncomeController");

incomeRoute.get("/", incomeController.getIncomes);
incomeRoute.post("/", incomeController.addIncomes);
incomeRoute.delete("/:id", incomeController.deleteIncomes);
incomeRoute.put("/:id", incomeController.updateIncomes);

module.exports = incomeRoute;
