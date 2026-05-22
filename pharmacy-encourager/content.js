function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function showEncouragement() {
  if (document.getElementById("encourager-overlay")) return;

  const photoUrl = chrome.runtime.getURL(getRandom(PHOTOS));
  const message = getRandom(MESSAGES);

  const overlay = document.createElement("div");
  overlay.id = "encourager-overlay";
  overlay.innerHTML = `
    <button class="encourager-close" aria-label="Close">✕</button>
    <img class="encourager-photo" src="${photoUrl}" alt="Your person" onerror="this.style.display='none'">
    <p class="encourager-message">${message}</p>
    <div class="encourager-progress"></div>
  `;

  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    overlay.classList.add("encourager-visible");
  });

  const DISMISS_MS = 8000;
  const progressBar = overlay.querySelector(".encourager-progress");
  progressBar.style.animationDuration = `${DISMISS_MS}ms`;
  progressBar.classList.add("encourager-progress-running");

  const dismissTimer = setTimeout(() => dismiss(overlay), DISMISS_MS);

  overlay.querySelector(".encourager-close").addEventListener("click", () => {
    clearTimeout(dismissTimer);
    dismiss(overlay);
  });
}

function dismiss(overlay) {
  overlay.classList.remove("encourager-visible");
  overlay.classList.add("encourager-hiding");
  overlay.addEventListener("transitionend", () => overlay.remove(), { once: true });
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "show-encouragement") {
    showEncouragement();
  }
});
