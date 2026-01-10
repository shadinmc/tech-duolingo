import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Quiz() {
  const { courseName } = useParams();
  const navigate = useNavigate();

  // Default questions
  const defaultQuestions = [
    {
      id: 1,
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "Hot Mail",
        "How to Make Lasagna",
        "High Text Markup Link",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      id: 2,
      question: "Which tag is used for JavaScript in HTML?",
      options: ["<js>", "<javascript>", "<script>", "<code>"],
      answer: "<script>",
    },
    {
      id: 3,
      question: "CSS is used to?",
      options: [
        "Style the page",
        "Add functionality",
        "Create database",
        "Write content",
      ],
      answer: "Style the page",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  const handleNext = () => {
    setSelectedOption("");
    if (currentIndex + 1 < defaultQuestions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      navigate("/result");
    }
  };

  const currentQuestion = defaultQuestions[currentIndex];

  return (
    <div
      className="container mt-5 d-flex flex-column align-items-center"
      style={{
        minHeight: "80vh",
        backgroundColor: "#e6f5e0",
        borderRadius: "10px",
        padding: "30px",
      }}
    >
      <div className="text-center mb-4">
        <h2 className="text-success">{courseName} Quiz</h2>
        <p className="text-dark">Answer the questions below:</p>
      </div>

      <div
        className="card shadow-sm w-100 p-4"
        style={{ maxWidth: "600px", borderColor: "#28a745" }}
      >
        <h5 className="text-success mb-3">
          Q{currentIndex + 1}. {currentQuestion.question}
        </h5>

        <div className="d-flex flex-column">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              className={`btn mb-2 text-start ${
                selectedOption === option
                  ? "btn-success text-white"
                  : "btn-outline-success"
              }`}
              onClick={() => setSelectedOption(option)}
              style={{
                backgroundColor:
                  selectedOption === option ? "#d3e85c" : "#ffffff",
                color: selectedOption === option ? "#fff" : "#28a745",
                borderColor: "#28a745",
              }}
              onMouseEnter={(e) => {
                if (selectedOption !== option)
                  e.target.style.backgroundColor = "#cce5ff";
              }}
              onMouseLeave={(e) => {
                if (selectedOption !== option)
                  e.target.style.backgroundColor = "#fff";
              }}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="d-flex justify-content-end mt-3">
          <button
            className="btn btn-success"
            disabled={!selectedOption}
            onClick={handleNext}
            style={{ fontWeight: "bold", padding: "8px 25px" }}
          >
            {currentIndex + 1 < defaultQuestions.length
              ? "Next"
              : "Finish Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
}
