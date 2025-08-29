"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../middleware/auth"));
const moodcontroller_1 = require("../controllers/moodcontroller");
const router = express_1.default.Router();
router.post("/", auth_1.default, moodcontroller_1.createMood);
router.get("/", moodcontroller_1.getAllMoods);
router.put("/:id", auth_1.default, moodcontroller_1.updateMood);
router.delete("/:id", auth_1.default, moodcontroller_1.deleteMood);
exports.default = router;
