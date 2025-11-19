const triggers = [
  "urgent",
  "verify now",
  "transfer money",
  "click immediately",
  "bank account",
  "password reset",
  "confirm your identity",
  "act now",
  "otp",
  "security alert",
  "account suspended"
];

function highlight() {
  let html = document.body.innerHTML;

  triggers.forEach((word) => {
    let regex = new RegExp(`(${word})`, "gi");
    html = html.replace(
      regex,
      `<span style="background:yellow; padding:2px; border-radius:4px">$1</span>`
    );
  });

  document.body.innerHTML = html;
}

highlight();

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "analyze") {
    const text = document.body.innerText.toLowerCase();
    const found = triggers.filter((t) => text.includes(t));
    const score = Math.min(found.length * 20, 100);
    sendResponse({ score, found });
  }
});
