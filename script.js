var qData = [
  {
    q: "Strait of Hormuz-এ Global Maritime Security Initiative কোন দুই দেশের নেতৃত্বে চালু হয়েছে?",
    a: "UK ও France",
    opts: ["USA ও UK", "UK ও France", "France ও Germany", "USA ও Japan"]
  },
  {
    q: "Strait of Hormuz বিশ্বে প্রায় কত শতাংশ তেল পরিবহনের জন্য গুরুত্বপূর্ণ?",
    a: "২০%",
    opts: ["১০%", "১৫%", "২০%", "৩০%"]
  },
  {
    q: "Pax Silica Initiative-এর মূল উদ্দেশ্য কী?",
    a: "Semiconductor supply chain শক্তিশালী করা",
    opts: ["Agriculture উন্নয়ন", "Semiconductor supply chain শক্তিশালী করা", "Tourism বৃদ্ধি", "Defence production বৃদ্ধি"]
  },
  {
    q: "Pax Silica Initiative-এ কোন দেশ নতুন সদস্য হিসেবে যোগ দিয়েছে?",
    a: "Philippines",
    opts: ["Vietnam", "Philippines", "Indonesia", "Malaysia"]
  },
  {
    q: "Startup India Initiative কোন সালে চালু হয়?",
    a: "2016",
    opts: ["2014", "2015", "2016", "2018"]
  },
  {
    q: "FY26-এ Startup India Initiative-এর অধীনে কতটির বেশি startup স্বীকৃতি পেয়েছে?",
    a: "55,200+",
    opts: ["40,000+", "50,000+", "55,200+", "60,000+"]
  },
  {
    q: "ISO 50001 সার্টিফিকেশন কোন বিষয়ের সাথে সম্পর্কিত?",
    a: "Energy Management",
    opts: ["Quality Management", "Energy Management", "Food Safety", "Environmental Audit"]
  },
  {
    q: "BWSSB কোন ক্ষেত্রে ISO 50001 অর্জন করেছে?",
    a: "Energy efficiency",
    opts: ["Water storage", "Energy efficiency", "Waste management", "Transport"]
  },
  {
    q: "RELIEF Scheme সম্প্রসারণের প্রধান কারণ কী?",
    a: "West Asia-র geopolitical tension",
    opts: ["COVID-19", "West Asia-র tension", "Flood", "Inflation"]
  },
  {
    q: "RELIEF Scheme মূলত কাদের জন্য প্রযোজ্য?",
    a: "Exporters",
    opts: ["Farmers", "Students", "Exporters", "Government employees"]
  },
  {
    q: "Kankaria Coaching Depot কেন গুরুত্বপূর্ণ?",
    a: "India-এর প্রথম Water Neutral depot",
    opts: ["Largest depot", "First electric depot", "Water Neutral depot", "Oldest depot"]
  },
  {
    q: "Water Neutral বলতে কী বোঝায়?",
    a: "ব্যবহৃত জল পুনরুদ্ধার/রিসাইকেল করা",
    opts: ["জল অপচয়", "জল সংরক্ষণ নয়", "ব্যবহৃত জল পুনরুদ্ধার", "জল আমদানি"]
  },
  {
    q: "Women’s Reservation Bill 2026 কত শতাংশ সংরক্ষণ প্রস্তাব করেছিল?",
    a: "33%",
    opts: ["25%", "30%", "33%", "50%"]
  },
  {
    q: "Women’s Reservation Bill পাস না হওয়ার প্রধান কারণ কী?",
    a: "সাংবিধানিক জটিলতা",
    opts: ["অর্থাভাব", "সাংবিধানিক জটিলতা", "প্রযুক্তিগত সমস্যা", "প্রাকৃতিক দুর্যোগ"]
  },
  {
    q: "Punjab Anti-Sacrilege Bill 2026-এর বর্তমান অবস্থা কী?",
    a: "Governor-এর অনুমোদনের অপেক্ষায়",
    opts: ["আইনে পরিণত হয়েছে", "বাতিল হয়েছে", "Governor-এর অনুমোদনের অপেক্ষায়", "Supreme Court-এ রয়েছে"]
  },
  {
    q: "Meghalaya-তে নতুন কোন ভাষাগুলি Official Language হিসেবে স্বীকৃতি পেয়েছে?",
    a: "Khasi ও Garo",
    opts: ["Hindi ও English", "Khasi ও Garo", "Assamese ও Bengali", "Tamil ও Telugu"]
  },
  {
    q: "Khasi ও Garo ভাষার স্বীকৃতির প্রধান উদ্দেশ্য কী?",
    a: "আঞ্চলিক সংস্কৃতি সংরক্ষণ",
    opts: ["Industrial growth", "Tourism", "Culture preservation", "Defence"]
  },
  {
    q: "Asia-এর richest person হিসেবে কে শীর্ষে উঠে এসেছেন?",
    a: "Gautam Adani",
    opts: ["Mukesh Ambani", "Gautam Adani", "Ratan Tata", "Elon Musk"]
  },
  {
    q: "Mukesh Ambani কোন কোম্পানির সাথে যুক্ত?",
    a: "Reliance Industries",
    opts: ["Adani Group", "Reliance Industries", "Tata Group", "Infosys"]
  },
  {
    q: "Global Maritime Security Initiative-এর মূল লক্ষ্য কী?",
    a: "সমুদ্রপথে নিরাপত্তা বৃদ্ধি",
    opts: ["Trade ban", "Military war", "Maritime security বৃদ্ধি", "Fishing control"]
  }
];
var curQ = 0, userScore = 0, qTimer, secLeft = 15;

function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    if (curQ >= qData.length) { showResult(); return; }
    secLeft = 15;
    document.getElementById("timer-box").innerHTML = secLeft;
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + "/" + qData.length;
    document.getElementById("main-q-text").innerHTML = qData[curQ].q;
    
    var optsHtml = "";
    qData[curQ].opts.forEach(opt => {
        optsHtml += `<button class="opt-btn" onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });
    document.getElementById("main-opt-container").innerHTML = optsHtml;
    startTimer();
}

function startTimer() {
    clearInterval(qTimer);
    qTimer = setInterval(() => {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if (secLeft <= 0) { 
            clearInterval(qTimer);
            checkAnswer(null, ""); 
        }
    }, 1000);
}

function checkAnswer(btn, selected) {
    clearInterval(qTimer);
    var correct = qData[curQ].a.trim();
    var btns = document.getElementsByClassName("opt-btn");
    
    // সঠিক উত্তর হাইলাইট করা
    for (let b of btns) {
        b.disabled = true;
        if (b.innerText.trim() === correct) {
            b.classList.add("correct-ans");
        }
    }

    
    if (selected.trim() === correct) {
        userScore++;
        document.getElementById("score-val").innerText = userScore;
    } else if (btn) {
        btn.classList.add("wrong-ans");
    }

    curQ++;
    setTimeout(loadQuestion, 1500);
}

function showResult() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("result-area").style.display = "block";
    
    var finalScore = userScore;
    var totalQ = qData.length;
    var feedback = "";
    var color = "";

    
    if (finalScore === totalQ) {
        feedback = "Outstanding! 🌟";
        color = "#388e3c";
    } else if (finalScore >= totalQ * 0.8) {
        feedback = "Very Good! 👏";
        color = "#0d47a1";
    } else if (finalScore >= totalQ * 0.5) {
        feedback = "Good! 👍";
        color = "#f57c00";
    } else {
        feedback = "Need More Practice! 📚";
        color = "#d32f2f";
    }

    document.getElementById("res-score").innerHTML = `
        <div style="color: ${color}; font-weight: bold; margin-bottom: 10px;">${feedback}</div>
        <div style="font-size: 2.5rem;">${finalScore} / ${totalQ}</div>
    `;
}
