const quiz = [
{
question: "What does HTML stand for?",
options: [
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language"
],
answer: 0
},
{
question: "Which language is used for styling web pages?",
options: [
"HTML",
"CSS",
"Java",
"Python"
],
answer: 1
},
{
question: "Which language is used to make websites interactive?",
options: [
"Java",
"Python",
"JavaScript",
"C++"
],
answer: 2
}
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreText = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

loadQuestion();

function loadQuestion(){

clearInterval(timer);
timeLeft = 15;
document.getElementById("timer").innerHTML="Time Left: "+timeLeft+"s";

timer = setInterval(function(){

timeLeft--;

document.getElementById("timer").innerHTML="Time Left: "+timeLeft+"s";

if(timeLeft==0){
clearInterval(timer);
nextQuestion();
}

},1000);

let q = quiz[currentQuestion];

question.innerHTML = q.question;

options.innerHTML="";

q.options.forEach((option,index)=>{

let btn=document.createElement("button");

btn.innerHTML=option;

btn.className="option";

btn.onclick=function(){

if(index===q.answer){
score++;
}

nextQuestion();

};

options.appendChild(btn);

});

}

function nextQuestion(){

clearInterval(timer);

currentQuestion++;

if(currentQuestion<quiz.length){

loadQuestion();

}

else{

showScore();

}

}

function showScore(){

question.innerHTML="Quiz Completed!";

options.innerHTML="";

document.getElementById("timer").style.display="none";

nextBtn.style.display="none";

scoreText.innerHTML="Your Score: "+score+" / "+quiz.length;

restartBtn.style.display="inline-block";

}

restartBtn.onclick=function(){

location.reload();

};