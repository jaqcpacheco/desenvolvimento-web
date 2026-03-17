function mostrarExercicio(id) {
  document.querySelectorAll('.exercicio').forEach(sec => {
    sec.classList.remove('ativo');
  });

  document.getElementById(id).classList.add('ativo');
}


function trocarTema(tema) {
  document.body.className = tema;
}


document.body.classList.add("light");


let valor = 0;

function alterarContador(tipo) {
  let passo = parseInt(document.getElementById("passo").value);

  if (isNaN(passo) || passo === 0) {
    passo = 1;
  }

  valor += tipo * passo;

  document.getElementById("valor").innerText = valor;
}



const imagens = [
  "https://picsum.photos/300?1",
  "https://picsum.photos/300?2",
  "https://picsum.photos/300?3",
  "https://picsum.photos/300?4",
  "https://picsum.photos/300?5",
  "https://picsum.photos/300?6",
  "https://picsum.photos/300?7",
  "https://picsum.photos/300?8"
];

const principal = document.getElementById("imagemPrincipal");
const container = document.getElementById("miniaturas");


principal.src = imagens[0];

imagens.forEach((img, index) => {
  const elemento = document.createElement("img");
  elemento.src = img;
  elemento.classList.add("miniatura");

  if (index === 0) elemento.classList.add("ativa");

  elemento.addEventListener("click", () => {
    principal.src = img;

    document.querySelectorAll(".miniatura").forEach(el =>
      el.classList.remove("ativa")
    );

    elemento.classList.add("ativa");
  });

  container.appendChild(elemento);
});
function alterarContador(tipo) {
  let passo = parseInt(document.getElementById("passo").value);

  if (isNaN(passo) || passo === 0) {
    passo = 1;
  }

  valor += tipo * passo;

  const el = document.getElementById("valor");
  el.innerText = valor;

  // efeito visual
  el.style.transform = "scale(1.2)";
  setTimeout(() => {
    el.style.transform = "scale(1)";
  }, 150);
}