const cores = [
  "rgb(242, 166, 99)",
  "rgb(74, 144, 217)",
  "rgb(140, 198, 63)",
  "rgb(115, 79, 150)",
  "rgb(249, 208, 75)",
  "rgb(242, 99, 99)",
];

const sequenciaCores = document.querySelector(".sequencia-cores");
const ListaDecoresASeremSelecionadas = document.querySelector(".cores");
const escolhaDoUsuario = [];
const btnVerificar = document.querySelector("#btn-verificar");

function mostrarSequencia(array, classe, lista) {
  array.forEach((cor) => {
    const li = document.createElement("li");
    li.setAttribute("draggable", true);
    li.style.backgroundColor = cor;
    li.classList.add(classe);

    lista.append(li);
  });
}

const sequenciaDeCores = mostrarSequencia(selecaoDeCoresEmOrdemAleatorio(cores), "cor", sequenciaCores);
const sequenciaCoresSelecao = mostrarSequencia(selecaoDeCoresEmOrdemAleatorio(cores), "cor-selecionada", ListaDecoresASeremSelecionadas);

const coresParaSelecao = [...document.querySelectorAll(".cor-selecionada")];
const espacosJogador = document.querySelectorAll(".cor-jogador");

espacosJogador.forEach((espaco) => {
  espaco.addEventListener("dragover", (evento) => {
    if (evento.dataTransfer.types.includes("cor")) {
      evento.preventDefault();
    }
  });
});

espacosJogador.forEach((espaco) => {
  espaco.addEventListener("drop", (evento) => {
    evento.preventDefault();
    const corRecebida = evento.dataTransfer.getData("cor");

    if (!espaco.style.backgroundColor) {
      espaco.style.backgroundColor = corRecebida;
      escolhaDoUsuario.push(corRecebida);
      console.log(escolhaDoUsuario);
    }
  });
});

coresParaSelecao.forEach((cor) => {
  cor.addEventListener("dragstart", (evento) => {
    const corSelecionada = evento.target.style.backgroundColor;

    cor.id = "dragged-cor";
    evento.dataTransfer.setData("cor", corSelecionada);
    evento.dataTransfer.effectAllowed = "move";
  });
});

function selecaoDeCoresEmOrdemAleatorio(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}


btnVerificar.addEventListener("click", () => {
  const verificarIgualdade =
    sequenciaDeCores.length === escolhaDoUsuario.length &&
    sequenciaDeCores.every((valor, index) => {
      return valor === escolhaDoUsuario[index];
    });

  if (verificarIgualdade) {
    console.log("sao iguais");
  } else {
    console.log("nao sao iguais");
  }
});
