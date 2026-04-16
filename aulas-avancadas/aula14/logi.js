// const caixa_mae = document.querySelector("#caixa")
const curso_elementos = ["curso 1", "curso 2", "curso 3", "curso 4"]
const caixa = document.querySelector("#caixa")

curso_elementos.map((ele,posicao)=>{
    const elemento_div = document.createElement("div")
    elemento_div.setAttribute("id", `C ${posicao}`)
    elemento_div.setAttribute("class", "curso")
    elemento_div.innerHTML = ele
    const bnt_limpar = document.createElement("img")
    bnt_limpar.setAttribute("class", "btn_limpar")
    bnt_limpar.setAttribute("src", "icon/icons8-lixeira-24.png")
    
// bnt_limpar.addEventListener("click", (evt)=>{
//     e.remove(evt.target)
// })
  
document.querySelector("div#caixa").appendChild(bnt_limpar)  
document.querySelector("div#caixa").appendChild(elemento_div)
})


