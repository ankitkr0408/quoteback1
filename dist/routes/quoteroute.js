"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const quotecontroller_1 = require("../controllers/quotecontroller");
const router = (0, express_1.Router)();
//path /quoteroute/get
router.get('/', (req, res) => {
    res.status(200).send("route is working!");
});
router.get("/get", quotecontroller_1.getQuotes);
router.post("/add", quotecontroller_1.addQuote);
router.delete("/delete/:id", quotecontroller_1.deleteQuote);
exports.default = router;
