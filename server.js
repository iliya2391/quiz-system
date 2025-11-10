const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const quiz = [
  {
    id: 1,
    q: "What is the capital of France?",
    options: ["Paris", "Berlin", "Madrid"],
    answer: "Paris"
  },
  {
    id: 2,
    q: "Which planet is known as the Red Planet?",
    options: ["Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    id: 3,
    q: "2 + 2 * 2 = ?",
    options: ["4", "6", "8"],
    answer: "6"
  }
];

app.get("/quiz", (req, res) => res.send(quiz));

app.listen(4000, () => console.log("✅ Quiz API running on port 4000"));
