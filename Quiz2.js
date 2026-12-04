const mcQuestions = [

    {
        q: "Grade-9 ၏အနုပညာ(ဂီတ) 2025-2026 သင်ရိုး၌ ကဗျာလွတ်အက မည်မျှပါဝင်သနည်း။",
        options: [
            "3",
            "4",
            "5"
        ],
        answer: 2
    },

    {
        q: "ကြာဖတ်လှန်အကသည် မည်သည့် အတန်းတွင်ပါဝင်သောအကဖြစ်သနည်း။",
        options: [
            "Grade-6",
            "Grade-7",
            "Grade-8"
        ],
        answer: 0
    },

    {
        q: "မည်သည့်ခုနှစ်တွင် မန္တလေးပန်တျာကျောင်းကို စတင်ဖွင့်လှစ်ခဲ့သနည်း။",
        options: [
            "1935",
            "1953",
            "1988"
        ],
        answer: 1
    },

    {
        q: "ကဗျာလွတ်အကတစ်မျိုးစီကို စည်းဝါးမည်မျှချက်စီ ကရသနည်း။",
        options: [
            "4ချက်",
            "6ချက်",
            "8ချက်"
        ],
        answer: 2
    },

    {
        q: "ကဗျာလွတ်အကကို စတင်၍ကရာတွင် မည်သည့်အနေအထားကို စတင်သတိပြုရမည်နည်း။",
        options: [
            "မျက်နှာအနေအထား",
            "စည်းဝါးအနေအထား",
            "ခွင်အနေအထား"
        ],
        answer: 2
    }

];



let mcIndex = 0;
let mcScore = 0;
let mcAnswered = false;



function showMC() {

    const q = mcQuestions[mcIndex];

    document.getElementById("mc-question").textContent = q.q;

    document.getElementById("mc-progress-text").textContent =
        "မေးခွန်း " + (mcIndex + 1) + " / " + mcQuestions.length;

    document.getElementById("mc-progress-bar").style.width =
        ((mcIndex + 1) / mcQuestions.length * 100) + "%";

    document.getElementById("mc-feedback").textContent = "";

    document.getElementById("mc-next").style.display = "none";

    const options = document.getElementById("mc-options");

    options.innerHTML = "";

    q.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "mc-option";

        button.textContent = option;

        button.onclick = function() {
            checkMC(index);
        };

        options.appendChild(button);

    });

    mcAnswered = false;

}


function checkMC(selectedIndex) {

    if (mcAnswered) return;

    mcAnswered = true;

    const q = mcQuestions[mcIndex];

    const buttons = document.querySelectorAll(".mc-option");

    const feedback = document.getElementById("mc-feedback");



    buttons.forEach(function(button, index) {

        button.disabled = true;

        if (index === q.answer) {

            button.classList.add("correct");

        }

        if (index === selectedIndex && selectedIndex !== q.answer) {

            button.classList.add("wrong");

        }

    });



    if (selectedIndex === q.answer) {

        mcScore++;

        feedback.textContent = " အဖြေမှန်ကန်ပါတယ်။ ✓";

        feedback.style.color = "#239B50";

    } else {

        feedback.textContent = " အဖြေမှားနေပါတယ်။ ✕";

        feedback.style.color = "#D93636";

    }



    const nextButton = document.getElementById("mc-next");

    nextButton.style.display = "inline-block";

    if (mcIndex === mcQuestions.length - 1) {

        nextButton.textContent = "ရလဒ်ကြည့်ရန်";

    } else {

        nextButton.textContent = "နောက်မေးခွန်း →";

    }

}

function nextMC() {

    if (!mcAnswered) return;

    mcIndex++;

    if (mcIndex < mcQuestions.length) {

        showMC();

    } else {

        showMCResult();

    }

}



function showMCResult() {

    const card = document.querySelector(".mc-card");

    let message = "";if (mcScore === mcQuestions.length) {

        message = "အရမ်းကောင်းပါတယ်။ မေးခွန်းအားလုံး မှန်ကန်ပါတယ်!";

    } else if (mcScore >= 3) {

        message = "ကောင်းပါတယ်။ ဆက်လက်လေ့လာကြည့်ပါ။";

    } else {

        message = "ထပ်မံလေ့လာပြီး ပြန်လည်ဖြေဆိုကြည့်ပါ။";

    }

    card.innerHTML =

        '<div class="mc-result">' +

        '<h2>ဖြေဆိုမှု ပြီးဆုံးပါပြီ!</h2>' +

        '<h1>' + mcScore + ' / ' + mcQuestions.length + '</h1>' +

        '<p>' + message + '</p>' +

        '<button onclick="restartMC()">ပြန်လည်ဖြေဆိုရန်</button>' +

        '<a href="quiz.html">Quiz ပင်မစာမျက်နှာ</a>' +

        '</div>';

}


function restartMC() {

    mcIndex = 0;

    mcScore = 0;

    mcAnswered = false;

    location.reload();

}



showMC();