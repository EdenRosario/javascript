const caixaElementos = ["HTML", "CSS", "JavaScript", "Angula"]
const novo_elemento = document.createElement("div")
const container = document.querySelector("#caixa1")
// novo_elemento.setAttribute("id", "C1")
// console.log(novo_elemento)
// caixa.appendChild(novo_elemento)
caixaElementos.map((el)=>{

    const newElemento = document.createElement("div")
    newElemento.setAttribute("id", "curso")
    newElemento.setAttribute("class", "curso c1")
    newElemento.innerHTML = el

    const bnt_lixeira = document.createElement("img")
    bnt_lixeira.setAttribute("src" , "icon/lixeira-de-reciclagem.png")
    bnt_lixeira.setAttribute("class", "btn_lixeira")
    newElemento.appendChild(bnt_lixeira)

    bnt_lixeira.addEventListener("click", (evt)=>{
        newElemento.remove(evt.target)
    })
    
    container.appendChild(newElemento)
    console.log(container)
})
    