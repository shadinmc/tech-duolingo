import { useParams, useNavigate } from "react-router-dom";

const learningContent = {
  React: [
    {
      question: "What is React?",
      answer:
        "React is a JavaScript library developed by Facebook for building fast and interactive user interfaces using reusable components.",
    },
    {
      question: "What is JSX?",
      answer:
        "JSX is a syntax extension for JavaScript that allows you to write HTML-like code inside JavaScript. It makes UI code more readable.",
    },
    {
      question: "What are Props?",
      answer:
        "Props are inputs passed from a parent component to a child component. They are read-only and help make components reusable.",
    },
    {
      question: "What is State?",
      answer:
        "State is a built-in object used to store data that can change over time. When state changes, the component re-renders.",
    },
    {
      question: "What are React Hooks?",
      answer:
        "Hooks are functions that allow you to use state and lifecycle features in functional components. Example: useState, useEffect.",
    },
  ],

  Java: [
    {
      question: "What is Java?",
      answer:
        "Java is a high-level, object-oriented programming language that is platform-independent using the JVM.",
    },
    {
      question: "What is OOP?",
      answer:
        "Object-Oriented Programming is a paradigm based on objects and classes. The four pillars are Encapsulation, Inheritance, Polymorphism, and Abstraction.",
    },
    {
      question: "What are Collections?",
      answer:
        "The Java Collections Framework provides classes and interfaces to store and manipulate groups of objects such as List, Set, and Map.",
    },
    {
      question: "What is Exception Handling?",
      answer:
        "Exception handling allows handling runtime errors using try, catch, finally, throw, and throws keywords.",
    },
  ],

  "Spring Boot": [
    {
      question: "What is Spring Boot?",
      answer:
        "Spring Boot is a framework that simplifies building Spring-based applications with auto-configuration and embedded servers.",
    },
    {
      question: "What are REST APIs?",
      answer:
        "REST APIs allow communication between client and server using HTTP methods like GET, POST, PUT, DELETE.",
    },
    {
      question: "What is Spring Data JPA?",
      answer:
        "Spring Data JPA simplifies database access by reducing boilerplate code using repositories.",
    },
    {
      question: "What is Spring Security?",
      answer:
        "Spring Security provides authentication, authorization, and protection against common security attacks.",
    },
  ],
};

export default function CourseTopics() {
  const { course } = useParams();
  const navigate = useNavigate();

  const topics = learningContent[course] || [];

  return (
    <div className="container mt-5">
      <h2 className="text-success mb-4">{course} – Learning Topics 📘</h2>

      <div className="accordion" id="learningAccordion">
        {topics.map((item, index) => (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse${index}`}
              >
                {item.question}
              </button>
            </h2>

            <div
              id={`collapse${index}`}
              className={`accordion-collapse collapse ${
                index === 0 ? "show" : ""
              }`}
              data-bs-parent="#learningAccordion"
            >
              <div className="accordion-body">{item.answer}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between mt-4">
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/learning-path")}
        >
          ← Back to Learning Path
        </button>

        <button
          className="btn btn-success"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
