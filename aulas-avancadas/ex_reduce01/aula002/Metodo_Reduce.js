const Vetor = document.querySelector("#Vetor")
const Btn_Reduzir = document.querySelector("#Btn_Reduzir")
const Resultado = document.querySelector("#Resultado")


const Elementos = [1,2,3,4,5]
let retu = []
let val=[]
let soma_dos_anteriores = 0
let soma_dos_atuais = 0
let maior = 0
let menor = 0
Vetor.innerHTML = `[${Elementos}]`
 
Btn_Reduzir.addEventListener("click",(evt)=>{
   const resposta =  Elementos.reduce((retorno, valor, posicao)=>{
    retu.push(retorno)
    val.push(valor)
    soma_dos_atuais+= valor
    soma_dos_anteriores+= retorno
    if(Infinity > retorno){
        maior = retorno 
    }
    if(retorno > menor){
        menor = retorno
    }
    return retorno + valor
    })
    Resultado.innerHTML = `Rusultado = ${resposta} </br> Retorno: [${retu}] </br> Valor: [${val}] </br> Soma dos retornos: ${soma_dos_anteriores} </br> Soma dos atuais: ${soma_dos_atuais} </br> Maior valor: ${maior} </br> Menor valor: ${menor}`
})