"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteQuote = exports.updateQuote = exports.getQuotesByMood = exports.getAllQuotes = exports.createQuote = void 0;
const quote_1 = __importDefault(require("../models/quote"));
const createQuote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const quote = new quote_1.default(req.body);
        yield quote.save();
        res.status(201).json(quote);
    }
    catch (_a) {
        res.status(500).json({ message: "Error creating quote" });
    }
});
exports.createQuote = createQuote;
const getAllQuotes = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const quotes = yield quote_1.default.find();
        res.json(quotes);
    }
    catch (_a) {
        res.status(500).json({ message: "Error fetching quotes" });
    }
});
exports.getAllQuotes = getAllQuotes;
const getQuotesByMood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const quotes = yield quote_1.default.find({ mood: req.params.mood });
        res.json(quotes);
    }
    catch (_a) {
        res.status(500).json({ message: "Error fetching quotes for mood" });
    }
});
exports.getQuotesByMood = getQuotesByMood;
const updateQuote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const quote = yield quote_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(quote);
    }
    catch (_a) {
        res.status(500).json({ message: "Error updating quote" });
    }
});
exports.updateQuote = updateQuote;
const deleteQuote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield quote_1.default.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    }
    catch (_a) {
        res.status(500).json({ message: "Error deleting quote" });
    }
});
exports.deleteQuote = deleteQuote;
