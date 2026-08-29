//Pegando variáveis nescessarias
const dayRequiredError = document.querySelector("#dayRequiredError"); // all
const dayInvalidError = document.querySelector("#dayInvalidError")
const monthRequiredError = document.querySelector("#monthRequiredError");
const monthInvalidError = document.querySelector("#monthInvalidError")
const yearRequiredError = document.querySelector("#yearRequiredError");
const yearInvalidError = document.querySelector("#yearInvalidError")
const resultadoAno = document.querySelector ("#resultadoAno")
const resultadoMes = document.querySelector ("#resultadoMes")
const resultadoDia = document.querySelector ("#resultadoDia")
let inputdia = Number(document.querySelector("input[name='day']").value);
let inputmes = Number(document.querySelector("input[name='month']").value);
let inputano = Number(document.querySelector("input[name='year']").value);
// 1 - pegar o dia mês e ano atuais
const date = new Date();
//cria a variavel que contém o dia mes e ano atuais
const dia = date.getDate();
const mes = date.getMonth() + 1;
const ano = date.getFullYear();
let retornodia 
let retornomes 
let retornoano 
function verificardia (){
  inputdia = Number(document.querySelector("input[name='day']").value);
  if (inputdia > 31) {
    dayInvalidError.style.display = "block" 
    retornodia = false
  }else{
    dayInvalidError.style.display = "none"
    retornodia = true
  }
  if (inputdia === 0) {
    dayRequiredError.style.display = "block"
    retornodia = false
  } else {
    dayRequiredError.style.display = "none"
    retornodia = true
  }
}
function verificarmes () {
inputmes = Number(document.querySelector("input[name='month']").value);
  if (inputmes > 12) {
    monthInvalidError.style.display = "block"
    retornomes = false
  }else{
    monthInvalidError.style.display = "none"
    retornomes = true
  }
  if (inputmes === 0) {
    monthRequiredError.style.display = "block"
    retornomes = false
  } else {
    monthRequiredError.style.display = "none"
    retornomes = true
  }
}
function verificarano (){
inputano = Number(document.querySelector("input[name='year']").value);
  if (inputano > 2026) {
    yearInvalidError.style.display = "block"
    retornoano = false 
  }else{
    yearInvalidError.style.display = "none"
    retornoano = true 
  }
  if (inputano === 0){
    yearRequiredError.style.display = "block"
    retornoano = false 
  } else {
    yearRequiredError.style.display = "none"  
    retornoano = true
  }
}
console.log (retornodia)
console.log (retornoano)
console.log (retornomes)
  function calcular(){
  if (retornodia === true ){

const resultadoDia1 = dia - inputdia 
const resultadoMes1 = mes - inputmes
const resultadoAno1 = ano - inputano


resultadoAno.textContent = resultadoAno1
resultadoMes.textContent = resultadoMes1
resultadoDia.textContent = resultadoDia1

}else{
  return false
}
}

// 2 Tratar o comportamento padrão de um formulário
// declarar o formulário
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  // 1 - criar as variaveis
  // pegar a variavel dia
  // pegar a variavel mês
  // pegar a variavel ano

  // 3 - fazer limitações de valores que o usuário pode usar e mostrar o feedback caso errados

  // limite dia < 31 && dia > 0
verificardia ()
  // limite mês < 12 && mês > 0
verificarmes ()
  // limite ano < 2026 && ano > 0
verificarano ()
  // 4 - calcular a idade
calcular()
// 5 - mostrar para o usuário na tela apertando o botão
});

