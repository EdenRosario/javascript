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
    Animar = setTimeout(mover,20,direcao)

}

Bnt_Esquerda.addEventListener("click",()=>{
   clearTimeout(Animar)
   mover(-1)
   
})

Bnt_Direita.addEventListener("click", ()=>{
  clearTimeout(Animar)
  mover(1)  
})

Bnt_Parar.addEventListener("click",()=>{
    clearTimeout(Animar)
})

window.addEventListener("load",Inicializar())