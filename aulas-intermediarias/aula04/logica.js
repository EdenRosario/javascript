const caixa1 = document.querySelector("#caixa1")
const caixa2 = document.querySelector("#caixa2")
const btn = document.querySelector("#bnt_copiar")
const divs = [...document.querySelectorAll(".curso")]
const todos_os_cursos =[...document.querySelectorAll(".c1")]

 //esta funcao pega todos os elementos clicados e adiciona uma class .selecionado para eles
   todos_os_cursos.map((elementos)=>{
     elementos.addEventListener("click", (eventos)=>{
        const evento_elemento = eventos.target
       evento_elemento.classList.toggle("selecionado")   
    })
     })
   
//esta funcao do botao adiciona e remove o elemento selecionado a caixa2 
   btn.addEventListener("click",()=>{
    const cursos_selecionados = [...document.querySelectorAll(".selecionado")]

   const cursos_nao_selecionados = [...document.querySelectorAll(".curso:not(.selecionado)")]

    cursos_selecionados.map((cursos)=>{
        caixa2.appendChild(cursos) 
    })

   cursos_nao_selecionados.map((cursos)=>{
       caixa1.appendChild(cursos)
    })
    })
  

   

   
   
