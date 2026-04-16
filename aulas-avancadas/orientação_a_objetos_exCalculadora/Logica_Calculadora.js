
const Teclas_Num = [...document.querySelectorAll(".num")]
const Teclas_Op = [...document.querySelectorAll(".T_Op")]
const Display = document.querySelector("#Resultado_Display")
const Bnt_Resultado = document.querySelector("#bnt_Igual")
const Bnt_Limpar = document.querySelector("#bnt_Limpar")
const Bnt_Copiar = document.querySelector("#bnt_Copiar")
const Bnt_Aba_Calc =document.querySelector("#Aba_Calculadora")
const Calc = document.querySelector("#Cacluladora")
const Img_Aba = document.querySelector("#img_aba")
let resultado = 0
let operadores = []
let numeros = []
let sinal = false
let decimal = false

Teclas_Num.map((el) => {
    el.addEventListener("click", (evt) => {
        sinal = false
        if (evt.target.innerHTML === ",") {
            if (!decimal) {
                decimal = true
                if (Display.innerHTML === "0") {
                    Display.innerHTML = "0,"
                } else {
                    Display.innerHTML += evt.target.innerHTML
                }
            }
        } else {
            if (Display.innerHTML === "0") {
                Display.innerHTML = ""
            }
            Display.innerHTML += evt.target.innerHTML
        }
    })
})
Teclas_Op.map((el) => {
    el.addEventListener("click", (evt) => {
        if(!sinal){
            sinal = true
            if(Display.innerHTML === ""){
                Display.innerHTML = ""
            }
            if(evt.target.innerHTML === "x"){
                Display.innerHTML += "*"
            }else{
                Display.innerHTML += evt.target.innerHTML
            }
        }
    })
})
const Calculadora = () => {
    decimal = false
    sinal = false
    operadores = Display.innerHTML.match(/[+\-*/]/g)
    numeros = Display.innerHTML.match(/[-+]?\d*\.?\d+/g)
    resultado = parseFloat(numeros[0])
    resultado = operadores.reduce((acumulador, operador, chave) => {
        let num = parseFloat(numeros[chave + 1])
        switch (operador) {
            case "+":
                return acumulador + num;
            case "-":
                return acumulador - num;
            case "*":
                return acumulador * num
            case "/":
                if (acumulador === 0) {
                    Display.innerHTML = "Não é possivel dividir por 0"
                    return acumulador
                } else {
                    return acumulador / num
                }
            default:
                return acumulador
        }
    }, resultado)
    Display.innerHTML = resultado
}

const clean = () => {
    Display.innerHTML = ""
    numeros = []
    operadores = []
}
Bnt_Resultado.addEventListener("click", (evt) => {
    if (Display.innerHTML === '') {
        return ''
    }
    Calculadora()
})
Bnt_Limpar.addEventListener("click", (evt) => {
    clean()
})

Bnt_Copiar.addEventListener("click", () => {
    navigator.clipboard.writeText(Display.innerHTML)
})

Bnt_Aba_Calc.addEventListener("click",(evt)=>{
    Calc.classList.toggle("Exibir_Calculadora")
   if( Calc.classList.contains("Exibir_Calculadora")){
    Img_Aba.setAttribute("src", "icons/icon_esquerdo.svg")
   }else{
    Img_Aba.setAttribute("src", "icons/icon_direito.svg")
   }
})














