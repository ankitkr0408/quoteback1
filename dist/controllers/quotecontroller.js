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
exports.deleteQuote = exports.addQuote = exports.getQuotes = void 0;
const quotemodel_1 = __importDefault(require("../models/quotemodel"));
const getQuotes = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const quotes = yield quotemodel_1.default.find();
        res.json(quotes);
    }
    catch (err) {
        res.status(500).json({ error: "Failed to fetch quotes" });
    }
});
exports.getQuotes = getQuotes;
const addQuote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { text, author, mood } = req.body;
        const newQuote = new quotemodel_1.default({ text, author, mood });
        yield newQuote.save();
        res.status(201).json(newQuote);
    }
    catch (err) {
        res.status(500).json({ error: "Failed to add quote" });
    }
});
exports.addQuote = addQuote;
const deleteQuote = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield quotemodel_1.default.findByIdAndDelete(id);
        res.json({ message: "Quote deleted" });
    }
    catch (err) {
        res.status(500).json({ error: "Failed to delete quote" });
    }
});
exports.deleteQuote = deleteQuote;
