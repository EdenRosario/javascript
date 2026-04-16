const Caixa_Vetor = document.querySelector("#Caixa_Vetor")
const Caixa_Resultado = document.querySelector("#Caixa_Resultado")
const Vetor = document.querySelector("#Ivetor")
const Caixe_de_Pesquisar = document.querySelector("#Caixe_de_Pesquisar")
const Bnt_Pesquisar = document.querySelector("#Bnt_Pesquisar")
const Iresultado = document.querySelector("#Iresultado")
const Txt_pesquisar = document.querySelector("#Txt_pesquisar")

const Valores = ["html", "c++", "javascript"]
Vetor.innerHTML = Valores

Bnt_Pesquisar.addEventListener("click", (evt) => {
    const Valor_nao_Encontrado = Valores.find((elemento, indice) => {
        Iresultado.innerHTML = 'Valor não envontrado'
        if (elemento.toUpperCase() == Txt_pesquisar.value.toUpperCase()) {

            Iresultado.innerHTML = `Elemento ${elemento} encontrado na posição ${indice}`
            return elemento
        }

    })
        if(!Valor_nao_Encontrado){
                `${window.alert("[ERRO]Valor não encontrado!!!   Por favor insira um valor valido")}`
            
        }
    })
    
