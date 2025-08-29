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
exports.deleteMood = exports.updateMood = exports.getAllMoods = exports.createMood = void 0;
const mood_1 = __importDefault(require("../models/mood"));
const createMood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const mood = new mood_1.default(req.body);
        yield mood.save();
        res.status(201).json(mood);
    }
    catch (_a) {
        res.status(500).json({ message: "Error creating mood" });
    }
});
exports.createMood = createMood;
const getAllMoods = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const moods = yield mood_1.default.find();
        res.json(moods);
    }
    catch (_a) {
        res.status(500).json({ message: "Error fetching moods" });
    }
});
exports.getAllMoods = getAllMoods;
const updateMood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const mood = yield mood_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(mood);
    }
    catch (_a) {
        res.status(500).json({ message: "Error updating mood" });
    }
});
exports.updateMood = updateMood;
const deleteMood = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield mood_1.default.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    }
    catch (_a) {
        res.status(500).json({ message: "Error deleting mood" });
    }
});
exports.deleteMood = deleteMood;
