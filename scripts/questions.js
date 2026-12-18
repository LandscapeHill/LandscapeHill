// Sends the "Ask us a question" form on the home page to Web3Forms
// without leaving the page, and shows the result under the button.

const qForm = document.getElementById("questionForm");
const qResult = document.getElementById("qResult");
const qSend = document.getElementById("qSend");

qForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  qResult.className = "";
  qResult.innerText = "Sending...";
  qSend.disabled = true;

  const data = new FormData(qForm);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: data
    });
    const json = await res.json();
    if (res.ok && json.success) {
      qResult.className = "ok";
      qResult.innerText = "Thanks - your question has been sent. We'll reply by email.";
      qForm.reset();
      if (window.hcaptcha) { hcaptcha.reset(); }
    } else {
      qResult.className = "err";
      qResult.innerText = json.message || "Sorry, that didn't send. Please try again.";
    }
  } catch (err) {
    qResult.className = "err";
    qResult.innerText = "Sorry, that didn't send - please check your connection and try again.";
  }
  qSend.disabled = false;
});
