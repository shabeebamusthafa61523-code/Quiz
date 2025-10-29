import React, { useState } from 'react'
import './Quizzapp.css'

export default function Quizapp() {
   const questions = [
{
question: "What is the capital of France?",
options: ["Berlin", "Madrid", "Paris", "Rome"],
answer: "Paris",
},
{
question: "Which language is used for web apps?",
options: ["Python", "Java", "PHP", "All of the above"],
answer: "All of the above",
},
{
question: "Which is the largest planet?",
options: ["Earth", "Jupiter", "Mars", "Venus"],
answer: "Jupiter",
},
];


const [current,setCurrent]=useState(0);
const [score,setScore]=useState(0);
const [show,setShow]=useState(false);
const [answers, setAnswers] = useState(Array(questions.length).fill(null));


const handleAnswer=(options)=>{
    const updatedAnswers = [...answers];
updatedAnswers[current] = options;
setAnswers(updatedAnswers);
}

const Prev=()=>{
    if (current > 0) {
setCurrent(current - 1);
}
}

const Next=()=>{
    if (current < questions.length - 1) {
setCurrent(current + 1);
} else {
calculateScore();
setShow(true);
}
}

const calculateScore =()=>{
    let total = 0;
questions.forEach((q, index) => {
if (answers[index] === q.answer) total++;
});
setScore(total);
}

const restartQuiz = () => {
setCurrent(0);
setScore(0);
setShow(false);
setAnswers(Array(questions.length).fill(null));
};

  return (
    <>
    <div>
       <h1> Quizapp</h1>
</div>

 {show ? (
  <div className='main'>
    <h2>Quiz Completed!</h2>
    <h3>Your Score: {score} / {questions.length}</h3>
    <button onClick={restartQuiz}>Restart</button>
  </div>
) : (
  <div>
    <h3>Question {current + 1} of {questions.length}</h3>
    <p>{questions[current].question}</p>

 {questions[current].options.map((option, index) => (
      <div className="que" key={index}>
        <input
          type="radio"
          name="option"
          checked={answers[current] === option}
          onChange={() => handleAnswer(option)}
        />
        {option}
      </div>
    ))}

      <div>
      <button onClick={Prev} disabled={current === 0}>Previous</button>
      <button onClick={Next}>
        {current === questions.length - 1 ? "Completed" : "Next"}
      </button>
    </div>
  </div>
)}
   
  



  </>
)}
