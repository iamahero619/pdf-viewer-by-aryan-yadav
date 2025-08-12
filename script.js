
// === CONFIGURE YOUR PDFS HERE ===
const pdfList = [
  { title: "Sample PDF 1", link: "https://drive.google.com/file/d/1F6IDz6dMow1TSPhVVnQOjfaxhZHMaQIb/view?usp=drive_link" },
  { title: "Sample PDF 2", link: "https://drive.google.com/file/d/1hRxJHzVZe0oInuReiVJuJxMFx2J5ppvU/view?usp=sharing" },
  { title: "Sample PDF 3", link: "https://drive.google.com/file/d/1X34L0vkTsxEjQ3qzhyLylnaDDWbA7pZI/view?usp=sharing" }
];

// Extract Google Drive File ID
function getDriveFileId(url) {
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

// Load homepage cards
function loadPDFCards() {
  const container = document.getElementById("pdfCards");
  pdfList.forEach(pdf => {
    const id = getDriveFileId(pdf.link);
    const thumb = `https://drive.google.com/thumbnail?id=${id}`;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<img src="${thumb}" alt="${pdf.title}"><div class="card-title">${pdf.title}</div>`;
    card.onclick = () => {
      window.location.href = `viewer.html?id=${id}`;
    };
    container.appendChild(card);
  });
}

// ===== VIEWER =====
let canvas, ctx, drawing = false, mode = "select";

function initViewer() {
  const urlParams = new URLSearchParams(window.location.search);
  const fileId = urlParams.get("id");
  if (!fileId) return;

  const pdfFrame = document.getElementById("pdfFrame");
  pdfFrame.src = `https://drive.google.com/file/d/${fileId}/preview`;

  canvas = document.getElementById("drawCanvas");
  ctx = canvas.getContext("2d");
  resizeCanvas();

  window.addEventListener("resize", resizeCanvas);

  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", stopDraw);
  canvas.addEventListener("mouseout", stopDraw);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function setMode(m) {
  mode = m;
  if (mode === "pen") {
    canvas.style.pointerEvents = "auto";
  } else {
    canvas.style.pointerEvents = "none";
  }
}

function startDraw(e) {
  if (mode !== "pen") return;
  drawing = true;
  ctx.strokeStyle = document.getElementById("penColor").value;
  ctx.lineWidth = document.getElementById("penSize").value;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}

function draw(e) {
  if (!drawing) return;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
}

function stopDraw() {
  drawing = false;
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function saveDrawing() {
  const image = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = image;
  link.download = "drawing.png";
  link.click();
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}
