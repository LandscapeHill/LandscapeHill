// Sends the "Ask us a question" form on the home page to Web3Forms
// without leaving the page, and shows the result under the button.

const qForm = document.getElementById("questionForm");
const qResult = document.getElementById("qResult");
const qSend = document.getElementById("qSend");

/* topic drop-down: show the market choice and set the email subject */
const qTopic = document.getElementById("qTopic");
const qMarketRow = document.getElementById("qMarketRow");
const qMarket = document.getElementById("qMarket");
const qSubject = document.getElementById("qSubject");

function updateTopic(){
  const trees = qTopic.value === "Lemon trees";
  qMarketRow.style.display = trees ? "" : "none";
  const wholesale = qTopic.value === "Wholesale / bulk order";
  qSubject.value = trees
    ? "Lemon tree enquiry" + (qMarket.value ? " - " + qMarket.value : "") + " (landscapehill.com)"
    : wholesale ? "Wholesale / bulk order enquiry (landscapehill.com)"
    : "Question from landscapehill.com";
}
qTopic.addEventListener("change", updateTopic);
qMarket.addEventListener("change", updateTopic);
if (new URLSearchParams(location.search).get("topic") === "trees") {
  qTopic.value = "Lemon trees";
}
updateTopic();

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
      updateTopic();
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
