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
exports.anonymousUser = exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_1 = __importDefault(require("../models/user"));
const register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    if (!email || !password)
        return res.status(400).json({ message: "Email/password required" });
    try {
        const existingUser = yield user_1.default.findOne({ email });
        if (existingUser)
            return res.status(400).json({ message: "User exists" });
        const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
        const user = new user_1.default({ email, password: hashedPassword });
        yield user.save();
        const token = jsonwebtoken_1.default.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        return res.status(201).json({ token, user: { email: user.email } });
    }
    catch (_a) {
        return res.status(500).json({ message: "Server error" });
    }
});
exports.register = register;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = req.body;
    try {
        const user = yield user_1.default.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });
        const isMatch = yield bcryptjs_1.default.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });
        const token = jsonwebtoken_1.default.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        return res.json({ token, user: { email: user.email } });
    }
    catch (_a) {
        return res.status(500).json({ message: "Server error" });
    }
});
exports.login = login;
//this is the controller for anonymous users without login 
const anonymousUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { deviceId } = req.body;
    if (!deviceId)
        return res.status(400).json({ message: "Device ID required" });
    try {
        let user = yield user_1.default.findOne({ deviceId });
        if (!user) {
            user = new user_1.default({ deviceId });
            yield user.save();
        }
        const token = jsonwebtoken_1.default.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.json({ token, user: { deviceId: user.deviceId, email: user.email || null } });
    }
    catch (_a) {
        return res.status(500).json({ message: "Server error" });
    }
});
exports.anonymousUser = anonymousUser;
