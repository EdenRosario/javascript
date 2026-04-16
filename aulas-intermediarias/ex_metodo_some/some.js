const Caixa_Vetor = document.querySelector("#Caixa_Vetor")
const Caixa_Resultado = document.querySelector("#Caixa_Resultado")
const Vetor = document.querySelector("#Ivetor")
const Caixe_de_Pesquisar = document.querySelector("#Caixe_de_Pesquisar")
const Bnt_Pesquisar = document.querySelector("#Bnt_Pesquisar")
const Iresultado = document.querySelector("#Iresultado")
const Txt_pesquisar = document.querySelector("#Txt_pesquisar")

const Valores = [15, 16, 16, 20,17]
Vetor.innerHTML = Valores

Bnt_Pesquisar.addEventListener("click", ()=>{
    const Idade_Maior = Valores.some((ele,ind)=>{
        if(ele <= 18){
            Iresultado.innerHTML = `Idade ${ele} menor que ${18} na posição ${ind}`
        }
        return ele >=18
        
        
    })
     if(Idade_Maior){
         Iresultado.innerHTML = `Ok`
     }
})


    
