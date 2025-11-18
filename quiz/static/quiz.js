document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".question-block");
  const total = questions.length;
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");
  const submitBtn = document.getElementById("submitBtn");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");

  let current = 0;
  let answers = new Array(total).fill(null);

  questions.forEach((question, qIndex) => {
    const opts = question.querySelectorAll(".opt");
    opts.forEach((opt, oIndex) => {
      opt.addEventListener("click", () => {
        answers[qIndex] = oIndex;
        opts.forEach(b => b.classList.remove("selected"));
        opt.classList.add("selected");
      });
    });
  });

  function showQuestion(index) {
    questions.forEach(q => q.style.display = "none");
    questions[index].style.display = "block";

    prevBtn.disabled = index === 0;
    nextBtn.style.display = index === total - 1 ? "none" : "inline-block";
    submitBtn.style.display = index === total - 1 ? "inline-block" : "none";

    const opts = questions[index].querySelectorAll(".opt");
    opts.forEach(b => b.classList.remove("selected"));
    if (answers[index] !== null) opts[answers[index]].classList.add("selected");

    const percent = total === 1 ? 100 : (index / (total - 1)) * 100;
    progressBar.style.width = percent + "%";
    progressText.textContent = `${index + 1} / ${total}`;
  }

  showQuestion(current);

  nextBtn.onclick = () => { if (current < total - 1) { current++; showQuestion(current); } };
  prevBtn.onclick = () => { if (current > 0) { current--; showQuestion(current); } };

  submitBtn.onclick = () => {
    fetch("/quiz/submit/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCookie('csrftoken')
      },
      body: JSON.stringify({ answers: answers })
    }).then(res => { if (res.redirected) { window.location.href = res.url; } });
  };

  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
      const cookies = document.cookie.split(";");
      for (let cookie of cookies) {
        cookie = cookie.trim();
        if (cookie.startsWith(name + "=")) {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  }
});
