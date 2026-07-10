const imageInput = document.getElementById("imageInput");
const analyzeButton = document.getElementById("analyzeButton");
const previewContainer = document.getElementById("previewContainer");
const previewImage = document.getElementById("previewImage");
const statusMessage = document.getElementById("statusMessage");
const resultContainer = document.getElementById("resultContainer");
const washInstruction = document.getElementById("washInstruction");
const dryInstruction = document.getElementById("dryInstruction");
const ironInstruction = document.getElementById("ironInstruction");
const bleachInstruction = document.getElementById("bleachInstruction");
const analysisSummary = document.getElementById("analysisSummary");

let selectedImageDataUrl = "";

function resetResults() {
  resultContainer.classList.add("hidden");
  washInstruction.textContent = "-";
  dryInstruction.textContent = "-";
  ironInstruction.textContent = "-";
  bleachInstruction.textContent = "-";
  analysisSummary.textContent =
    "Resultado simulado para validar a experiência do produto.";
}

function setStatus(message, isSuccess = false) {
  statusMessage.textContent = message;
  statusMessage.style.background = isSuccess ? "#e8fff3" : "#f6f8fc";
  statusMessage.style.color = isSuccess ? "#0f7a43" : "#5c6b85";
}

function buildMockAnalysis(fileName) {
  const normalizedName = fileName.toLowerCase();

  if (normalizedName.includes("delicado") || normalizedName.includes("silk")) {
    return {
      wash: "Lavar à mão",
      dry: "Secar na sombra",
      iron: "Passar em baixa temperatura",
      bleach: "Não usar alvejante",
      summary:
        "A etiqueta parece indicar tecido delicado. O ideal é lavagem suave, secagem natural e calor baixo ao passar."
    };
  }

  if (normalizedName.includes("jeans") || normalizedName.includes("denim")) {
    return {
      wash: "Lavar na máquina",
      dry: "Secar no varal",
      iron: "Passar em temperatura média",
      bleach: "Não usar alvejante",
      summary:
        "A leitura inicial sugere uma peça resistente, com lavagem comum e secagem natural para preservar a cor."
    };
  }

  return {
    wash: "Lavar em água fria",
    dry: "Não usar secadora",
    iron: "Passar em baixa temperatura",
    bleach: "Não usar alvejante",
    summary:
      "Resultado inicial do MVP: a etiqueta foi interpretada como peça de cuidado moderado, priorizando água fria e secagem natural."
  };
}

imageInput.addEventListener("change", (event) => {
  const [file] = event.target.files || [];

  resetResults();

  if (!file) {
    selectedImageDataUrl = "";
    previewImage.removeAttribute("src");
    previewContainer.classList.remove("has-image");
    previewContainer.classList.add("is-empty");
    analyzeButton.disabled = true;
    setStatus("Envie uma imagem para começar.");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    selectedImageDataUrl = reader.result;
    previewImage.src = selectedImageDataUrl;
    previewContainer.classList.remove("is-empty");
    previewContainer.classList.add("has-image");
    analyzeButton.disabled = false;
    setStatus(
      "Imagem carregada. Toque em analisar para gerar um resumo inicial."
    );
  };

  reader.readAsDataURL(file);
});

analyzeButton.addEventListener("click", () => {
  const [file] = imageInput.files || [];

  if (!selectedImageDataUrl || !file) {
    setStatus("Selecione uma imagem antes de analisar.");
    return;
  }

  analyzeButton.disabled = true;
  analyzeButton.textContent = "Analisando...";

  setStatus("Processando a etiqueta e interpretando instruções...");

  window.setTimeout(() => {
    const result = buildMockAnalysis(file.name);

    washInstruction.textContent = result.wash;
    dryInstruction.textContent = result.dry;
    ironInstruction.textContent = result.iron;
    bleachInstruction.textContent = result.bleach;
    analysisSummary.textContent = result.summary;

    resultContainer.classList.remove("hidden");
    setStatus("Análise concluída com sucesso.", true);

    analyzeButton.disabled = false;
    analyzeButton.textContent = "Analisar etiqueta";
  }, 1400);
});

// Made with Bob
