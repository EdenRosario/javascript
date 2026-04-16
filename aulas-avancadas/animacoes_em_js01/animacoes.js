const Bnt_Esquerda = document.querySelector("#Bnt_Esquerda")
const Bnt_Direita = document.querySelector("#Bnt_Direita")
const Carro = document.querySelector("#I_Carro")
const Bnt_Parar = document.querySelector("#Bnt_Parar")


let Animar = null


const Inicializar = ()=>{
    Carro.style = "position:relative;left:0px"
}

const mover = (direcao)=>{
    Carro.style.left = `${parseInt(Carro.style.left) + (10 * direcao)}px`

}

Bnt_Esquerda.addEventListener("click",()=>{
    // let posicao = parseInt(Carro.style.left)
    // posicao -= 10
    // Carro.style = `position:relative; left:${posicao}px`

    clearInterval(Animar)
    Animar = setInterval(mover,20, -1)
   
})

Bnt_Direita.addEventListener("click", ()=>{
    // let posicao = parseInt(Carro.style.left)
    // posicao += 10
    // Carro.style = `position:relative; left:${posicao}px`
    clearInterval(Animar)
    Animar = setInterval(mover,20,1)
    
})

Bnt_Parar.addEventListener("click",()=>{
    clearInterval(Animar)
})

window.addEventListener("load",Inicializar())