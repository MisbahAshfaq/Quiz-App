// Firebase Configuration
var firebaseConfig = {
  apiKey: "AIzaSyCZVLmZGL6Ah14cQvCmyy7xNLuRBkYd8jY",
  authDomain: "quiz-app-1169e.firebaseapp.com",
  projectId: "quiz-app-1169e",
  storageBucket: "quiz-app-1169e.firebasestorage.app",
  messagingSenderId: "47499971879",
  appId: "1:47499971879:web:a9007d3a3f789c45252d02",
  databaseURL: "https://quiz-app-1169e-default-rtdb.firebaseio.com/",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var db = firebase.database();

// Questions
var questions = [
  {
    question: "Q1: HTML Stands for?",
    option1: "Hyper Text Markup Language",
    option2: "Hyper Tech Markup Language",
    option3: "Hyper Touch Markup Language",
    corrAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Q2:CSS Stands for",
    option1: "Cascoding Style Sheets",
    option2: "Cascading Style Sheets",
    option3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets",
  },
  {
    question: "Q3:Which tag is used for most large heading",
    option1: "<h6>",
    option2: "<h2>",
    option3: "<h1>",
    corrAnswer: "<h1>",
  },
  {
    question: "Q4:Which tag is used to make element unique ",
    option1: "id",
    option2: "class",
    option3: "label",
    corrAnswer: "id",
  },
  {
    question: "Q5:Any element assigned with id, can be get in css ",
    option1: "by # tag",
    option2: "by @ tag",
    option3: "by & tag",
    corrAnswer: "by # tag",
  },
  {
    question: "Q6:CSS can be used with ______ methods ",
    option1: "8",
    option2: "3",
    option3: "4",
    corrAnswer: "3",
  },
  {
    question: "Q7:In JS variable types are ____________ ",
    option1: "6",
    option2: "3",
    option3: "8",
    corrAnswer: "8",
  },
  {
    question: "Q8:In array we can use key name and value ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
  {
    question: "Q9:toFixed() is used to define length of decimal ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "True",
  },
  {
    question: "Q10:push() method is used to add element in the start of array ",
    option1: "True",
    option2: "False",
    option3: "None of above",
    corrAnswer: "False",
  },
];

var quesElement = document.getElementById("ques");
var option1 = document.getElementById("opt1");
var option2 = document.getElementById("opt2");
var option3 = document.getElementById("opt3");
var nextBtn = document.getElementById("btn");

var index = 0;
var score = 0;
var min = 1;
var sec = 59;
var interval;

function timer() {
  var pElement = document.getElementById("time");
  pElement.innerHTML = min + ":" + sec;
  sec--;
  if (sec < 0) {
    min--;
    sec = 59;
    if (min < 0) {
      min = 1;
      sec = 59;
      nextQuestion();
    }
  }
}

interval = setInterval(timer, 1000);

function showQuestion() {
  if (index < questions.length) {
    quesElement.innerText = questions[index].question;
    option1.innerText = questions[index].option1;
    option2.innerText = questions[index].option2;
    option3.innerText = questions[index].option3;
  }
}

function nextQuestion() {
  var allInputs = document.getElementsByTagName("input");

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      var userValue = allInputs[i].value;
      var selected = questions[index]["option" + userValue];
      var correct = questions[index]["corrAnswer"];

      if (selected === correct) {
        score++;
      }
      allInputs[i].checked = false;
    }
  }

  index++;
  nextBtn.disabled = true;

  if (index >= questions.length) {
    clearInterval(interval);
    var percent = ((score / questions.length) * 100).toFixed(0);
    var msg = "";

    if (percent < 50) msg = "Try next time!";
    else if (percent < 60) msg = "You can do better!";
    else if (percent < 70) msg = "Good job!";
    else if (percent < 80) msg = "Excellent!";
    else msg = "Wonderful!";

    Swal.fire({
      title: msg,
      text: "Your score: " + percent + "%",
      icon: "success",
      confirmButtonColor: "#d4baf3",
    });

    var resultRef = db.ref("quizResults").push();
    resultRef.set({
      score: score,
      total: questions.length,
      percentage: percent,
      time: new Date().toLocaleString(),
    });
    console.log("✅ Score saved to Firebase!");
  } else {
    showQuestion();
    min = 1;
    sec = 59;
  }
}

showQuestion();

function enableNext() {
  nextBtn.disabled = false;
}
