// const caixa_mae = document.querySelector("#caixa")
const curso_elementos = ["curso 1", "curso 2", "curso 3", "curso 4"]
const caixa = document.querySelector("#caixa")

curso_elementos.map((ele,posicao)=>{
    const elemento_div = document.createElement("div")
    elemento_div.setAttribute("id", `C ${posicao}`)
    elemento_div.setAttribute("class", "curso")
    elemento_div.innerHTML = ele
    document.querySelector("div#caixa").appendChild(elemento_div)
})

