"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../middleware/auth"));
const quotecontroller_1 = require("../controllers/quotecontroller");
const router = express_1.default.Router();
router.post("/", auth_1.default, quotecontroller_1.createQuote);
router.get("/", quotecontroller_1.getAllQuotes);
router.get("/mood/:mood", quotecontroller_1.getQuotesByMood);
router.put("/:id", auth_1.default, quotecontroller_1.updateQuote);
router.delete("/:id", auth_1.default, quotecontroller_1.deleteQuote);
exports.default = router;
