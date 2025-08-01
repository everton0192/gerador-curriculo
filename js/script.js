const form = document.getElementById("curriculoForm");
const curriculoGerado = document.getElementById("curriculoGerado");
const downloadBtn = document.getElementById("downloadPDF");

document.getElementById("toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(form);
    const nome = formData.get("nome");
    const cargo = formData.get("cargo");
    const linkedin = formData.get("linkedin");
    const github = formData.get("github");
    const experiencia = formData.get("experiencia");
    const formacao = formData.get("formacao");
    const habilidades = formData.get("habilidades");

    curriculoGerado.innerHTML = `
  <h2>${nome}</h2>
  <p><strong>Cargo desejado:</strong> ${cargo}</p>
  <p><strong>LinkedIn:</strong> <a href="${linkedin}" target="_blank">${linkedin}</a></p>
  <p><strong>GitHub:</strong> <a href="${github}" target="_blank">${github}</a></p>

  <h3>Experiência</h3>
  <p>${experiencia}</p>

  <h3>Formação</h3>
  <p>${formacao}</p>

  <h3>Habilidades</h3>
  <p>${habilidades}</p>
`;
// Mostrar preview e rolar até ele
  const previewSection = document.getElementById("preview");
  previewSection.style.display = "block";
  previewSection.scrollIntoView({ behavior: "smooth" });

});

downloadBtn.addEventListener("click", function () {
    const opt = {
        margin: 0.5,
        filename: 'curriculo.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(curriculoGerado).save();
});