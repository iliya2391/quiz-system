import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:4000/quiz").then((res) => setQuestions(res.data));
  }, []);


  const checkAnswer = (option) => {
    if (option === questions[index].answer) {
      setScore(score + 1);
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
    }
  };

  if (!questions.length) return <h3>Loading questions...</h3>;

  return (
    <div style={{ textAlign: "center", padding: 30 }}>
      <h1>🧠 Online Quiz System</h1>

      {finished ? (
        <h2>
          ✅ You scored {score} out of {questions.length}
        </h2>
      ) : (
        <div>
          <h3>
            Question {index + 1} / {questions.length}
          </h3>
          <p>{questions[index].q}</p>

          {questions[index].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => checkAnswer(opt)}
              style={{
                display: "block",
                margin: "10px auto",
                padding: "10px 20px",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
