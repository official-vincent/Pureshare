const modes = document.querySelectorAll(".mode");
const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const speedValue = document.getElementById("speedValue");
const dropZone = document.getElementById("dropZone");
const uploadButton = document.getElementById("uploadButton");

let progress = 0;

const speedByMode = {
  online: "1.2 GB/s",
  offline: "980 MB/s",
};

modes.forEach((button) => {
  button.addEventListener("click", () => {
    modes.forEach((mode) => mode.classList.remove("active"));
    button.classList.add("active");
    const selectedMode = button.dataset.mode;
    speedValue.textContent = speedByMode[selectedMode];
  });
});

const simulateTransfer = () => {
  progress = 0;
  const timer = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
    }
    progressBar.style.width = `${progress}%`;
    progressLabel.textContent = `${Math.round(progress)}% synced`;
  }, 240);
};

[dropZone, uploadButton].forEach((element) => {
  element.addEventListener("click", simulateTransfer);
});
