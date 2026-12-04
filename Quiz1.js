
const tfQuestions = [

    {
        q: "အက ကသည့်အခါ မျက်နှာကို ဆူပုပ်၍ ထားရမည်။",
        answer: false
    },

    {
        q: "ကဗျာလွတ်အက ကသည့်အခါ ညာခြေမှ အရင် စ၍ကရသည်။",
        answer: true
    },

    {
        q: "ကဗျာလွတ်အကကို စိန်ဗေဒါ ကတီထွင်ခဲ့သည်။",
        answer: false
    },

    {
        q: "ကဗျာလွတ်အက၏သင်ရိုးသည် ၈၈ အရေးခင်းမတိုင်ခင် ဖျက်ဆီးခံခဲ့ရသည်။ ",
        answer: false
    },

    {
        q: "Grade-9 ၏အနုပညာ(ဂီတ) 2025-2026 သင်ရိုး၌ အမျိုးသားကဗျာလွတ်အက 2မျိုးပါဝင်သည်။",
        answer: true
    }

];



let tfIndex = 0;
let tfScore = 0;
let tfAnswered = false;



function showTF() {

    const q = tfQuestions[tfIndex];

    document.getElementById("tf-question").textContent = q.q;

    document.getElementById("tf-progress-text").textContent =
        "မေးခွန်း " + (tfIndex + 1) + " / " + tfQuestions.length;

    document.getElementById("tf-progress-bar").style.width =
        ((tfIndex + 1) / tfQuestions.length * 100) + "%";

    document.getElementById("tf-feedback").textContent = "";

    document.getElementById("tf-next").style.display = "none";

    const options = document.getElementById("tf-options");

    options.innerHTML = "";

    const answers = [
        {
            text: "မှန်",
            value: true
        },
        {
            text: "မှား",
            value: false
        }
    ];

    answers.forEach(function(item) {

        const button = document.createElement("button");

        button.className = "tf-option";

        button.textContent = item.text;

        button.onclick = function() {
            checkTF(item.value);
        };

        options.appendChild(button);

    });

    tfAnswered = false;

}


function checkTF(selectedAnswer) {

    if (tfAnswered) return;

    tfAnswered = true;

    const correctAnswer = tfQuestions[tfIndex].answer;

    const buttons = document.querySelectorAll(".tf-option");

    const feedback = document.getElementById("tf-feedback");

    buttons.forEach(function(button) {

        const buttonAnswer = button.textContent === "မှန်";

        button.disabled = true;

        if (buttonAnswer === correctAnswer) {


            button.classList.add("correct");

        }

        if (buttonAnswer === selectedAnswer &&
            selectedAnswer !== correctAnswer) {

            button.classList.add("wrong");

        }

    });


    if (selectedAnswer === correctAnswer) {

        tfScore++;

        feedback.textContent =
            "✓ မှန်ကန်ပါတယ်။";

        feedback.style.color = "#239B50";

    } else {

        feedback.textContent =
            "✕ အဖြေမှားနေပါတယ်။";

        feedback.style.color = "#D93636";

    }

    const nextButton = document.getElementById("tf-next");

    nextButton.style.display = "inline-block";

    if (tfIndex === tfQuestions.length - 1) {

        nextButton.textContent = "ရလဒ်ကြည့်ရန်";

    } else {

        nextButton.textContent = "နောက်မေးခွန်း →";

    }

}


function nextTF() {

    if (!tfAnswered) return;

    tfIndex++;

    if (tfIndex < tfQuestions.length) {

        showTF();

    } else {

        showTFResult();

    }

}

function showTFResult() {

    const card = document.querySelector(".tf-card");

    let message = "";

    if (tfScore === tfQuestions.length) {

        message = "အရမ်းကောင်းပါတယ်။ မေးခွန်းအားလုံး မှန်ကန်ပါတယ်!";

    } else if (tfScore >= 3) {

        message = "ကောင်းပါတယ်။ ဆက်လက်လေ့လာကြည့်ပါ။";

    } else {message = "ထပ်မံလေ့လာပြီး ပြန်လည်ဖြေဆိုကြည့်ပါ။";

    }

    card.innerHTML =

        '<div class="tf-result">' +

        '<h2>ဖြေဆိုမှု ပြီးဆုံးပါပြီ!</h2>' +

        '<h1>' + tfScore + ' / ' + tfQuestions.length + '</h1>' +

        '<p>' + message + '</p>' +

        '<button onclick="restartTF()">ပြန်လည်ဖြေဆိုရန်</button>' +

        '<a href="Quiz.html">Quiz ပင်မစာမျက်နှာ</a>' +

        '</div>';

}

function restartTF() {

    tfIndex = 0;

    tfScore = 0;

    tfAnswered = false;

    location.reload();

}
showTF();