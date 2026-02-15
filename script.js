const password = document.getElementById("password");
const bar = document.getElementById("progress-bar");
const scoreText = document.getElementById("score-text");
const crackTime = document.getElementById("crack-time");
const suggestions = document.getElementById("suggestions");

const toggle = document.getElementById("toggle");
const themeBtn = document.getElementById("theme-toggle");

/* ================= PASSWORD VISIBILITY ================= */
toggle.onclick = () => {
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
};

/* ================= DARK THEME TOGGLE ================= */
themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

/* ================= PASSWORD STRENGTH CHECK ================= */
password.addEventListener("input", () => {
    const val = password.value;
    let score = 0;
    suggestions.innerHTML = "";

    // Rules
    const rules = [
        { regex: /.{8,}/, text: "At least 8 characters" },
        { regex: /[A-Z]/, text: "Include uppercase letter" },
        { regex: /[a-z]/, text: "Include lowercase letter" },
        { regex: /[0-9]/, text: "Include a number" },
        { regex: /[^A-Za-z0-9]/, text: "Include a special symbol" }
    ];

    rules.forEach(rule => {
        const li = document.createElement("li");
        if (rule.regex.test(val)) {
            score++;
            li.textContent = "✔ " + rule.text;
            li.style.color = "green";
        } else {
            li.textContent = "✖ " + rule.text;
            li.style.color = "red";
        }
        suggestions.appendChild(li);
    });

    // Progress bar
    const percent = (score / rules.length) * 100;
    bar.style.width = percent + "%";

    // Strength level
    if (score <= 2) {
        bar.style.background = "#e74c3c";
        scoreText.textContent = "Password Strength: Weak";
        crackTime.textContent = "Estimated crack time: Seconds to minutes";
    } 
    else if (score <= 4) {
        bar.style.background = "#f39c12";
        scoreText.textContent = "Password Strength: Medium";
        crackTime.textContent = "Estimated crack time: Hours to days";
    } 
    else {
        bar.style.background = "#27ae60";
        scoreText.textContent = "Password Strength: Strong";
        crackTime.textContent = "Estimated crack time: Years";
    }

    // Reset if empty
    if (val.length === 0) {
        bar.style.width = "0%";
        scoreText.textContent = "";
        crackTime.textContent = "";
        suggestions.innerHTML = "";
    }
});
