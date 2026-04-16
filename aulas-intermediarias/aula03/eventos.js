

const cursos = [...document.getElementsByTagName('div')]

 cursos.map((elementos_cursos)=>{
   elementos_cursos.addEventListener("click",(evt)=>{
        const evento = evt.target
         evento.classList.add("destaque")  
         console.log(`${elementos_cursos.innerHTML} foi clicado`) 
     })
 })
