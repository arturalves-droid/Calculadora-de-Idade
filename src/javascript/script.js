//Pegando variáveis nescessarias
const dayRequiredError = document.querySelector("#dayRequiredError");
const dayInvalidError = document.querySelector("#dayInvalidError");
const monthRequiredError = document.querySelector("#monthRequiredError");
const monthInvalidError = document.querySelector("#monthInvalidError");
const yearRequiredError = document.querySelector("#yearRequiredError");
const yearInvalidError = document.querySelector("#yearInvalidError");
const resultadoAno = document.querySelector("#resultadoAno");
const resultadoMes = document.querySelector("#resultadoMes");
const resultadoDia = document.querySelector("#resultadoDia");
let inputdia = Number(document.querySelector("input[name='day']").value);
let inputmes = Number(document.querySelector("input[name='month']").value);
let inputano = Number(document.querySelector("input[name='year']").value);
// 1 - pegar o dia mês e ano atuais
const date = new Date();
//cria a variavel que contém o dia mes e ano atuais
const dia = date.getDate();
const mes = date.getMonth() + 1;
const ano = date.getFullYear();
let retornodia;
let retornomes;
let retornoano;

const mostrarErro = () => {
  document.querySelectorAll(".invalidError, .requiredError").forEach((span) => {
    span.classList.remove("hide");
  });
};

// function verificarCampos(input) {''}

function calcular() {
  const resultadoDia1 = dia - inputdia;
  const resultadoMes1 = mes - inputmes;
  const resultadoAno1 = ano - inputano;
  resultadoAno.textContent = resultadoAno1;
  resultadoMes.textContent = resultadoMes1;
  resultadoDia.textContent = resultadoDia1;
}

// 2 Tratar o comportamento padrão de um formulário
// declarar o formulário
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  //limparErro();
  //validações
  
  calcular();
});
