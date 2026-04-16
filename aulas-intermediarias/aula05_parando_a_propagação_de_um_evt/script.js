const caixa1 = document.querySelector("#caixa1")
const todos_elementos = [...document.querySelectorAll(".curso")]

caixa1.addEventListener("click",(evt)=>{
    console.log("clicou")
})

todos_elementos.map((ele)=>{
    ele.addEventListener("click", (evt)=>{
        evt.stopPropagation()
    })
})