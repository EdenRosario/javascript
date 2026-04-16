const Caixa_Vetor = document.querySelector("#Caixa_Vetor")
const Caixa_Resultado = document.querySelector("#Caixa_Resultado")
const Vetor = document.querySelector("#Ivetor")
const Caixe_de_Pesquisar = document.querySelector("#Caixe_de_Pesquisar")
const Bnt_Pesquisar = document.querySelector("#Bnt_Pesquisar")
const Iresultado = document.querySelector("#Iresultado")
const Txt_pesquisar = document.querySelector("#Txt_pesquisar")

const Valores = [18, 20, 25, 30, 20]
Vetor.innerHTML = Valores

Bnt_Pesquisar.addEventListener("click", ()=>{
    const Idade_Maior = Valores.every((ele,ind)=>{
        if(ele <= Txt_pesquisar.value){
            Iresultado.innerHTML = `Idade ${ele} menor que ${Txt_pesquisar.value} na posição ${ind}`
        }
        return ele >= Txt_pesquisar.value
    })
    if(Idade_Maior){
        Iresultado.innerHTML = `Todas as idades são maiores/iguais a ${Txt_pesquisar.value}`
    }
})


    
