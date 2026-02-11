const express = require("express");
const router = express.Router();
const { saveOrUpdateGrocery } = require("../controllers/groceryController");
const { deleteGrocery } = require("../controllers/groceryController")

router.post("/", saveOrUpdateGrocery); // ONE API ENOUGH
router.delete("/:id",deleteGrocery)

module.exports = router;
