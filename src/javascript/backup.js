/**
 * 
 * criar uma função de mostrar erros, essa função vai receber 2 parametros 
 * input e tipodoerro 
 * dentro dessa função serão classificados todos os erros possiveis separados por variaveis
 * (se for erro de campo válido, se for erro de data inválida e se for erro de data muito no futuro)
 * 
 *  Ex: mostrarErro(input, tipo)
 * 
 * 
 * Tu vai refatorar tudo
 * 
 * Envio do formulário (addEventListener("submit")) 
 *      - Limpar todos os erros 
 *      - Buscar os valores do formulario
 *      - cria a variavel que contém o dia mes e ano atuais
 *      - Validar os erros (que vem da função de mostrarErros)
 *      - Se tiver erro retorne (só o return faz o código parar)
 *      - Fazer o cálculo de idade e mostrar na tela
 * 
 * 
 *  Ex: limparErro
 * 
 *      document.querySelectorAll(".invalidError", ".requiredError")
 *      .forEach((error) => {  error.classList.add('hide')  })
 * 
    const invalidError = document.querySelectorAll(".invalidError");
    console.log(invalidError)
    invalidError[0]
    invalidError[0].style.display = 'none';
    invalidError[0].style.display = "none";
 * 
 */




function verificardia (){
  inputdia = Number(document.querySelector("input[name='day']").value);
  console.log (inputdia)
  if (inputdia > 31) {
    dayInvalidError.style.display = "block" 
    return retornodia = false
  }else if (inputdia <= 31 && inputdia > 0){
    dayInvalidError.style.display = "none"
    return retornodia = true
  }
  else if (inputdia === 0) {
    dayRequiredError.style.display = "block"
    console.log (inputdia)
    return retornodia = false
  } else{
    dayRequiredError.style.display = "none"
    return retornodia = true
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