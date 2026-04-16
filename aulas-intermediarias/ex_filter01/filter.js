const Caixa_Curso = document.querySelector("#Caixa_Cursos")
const Bnt_C = [...document.querySelectorAll(".curso")]
const c1_2 = document.querySelector("#c1_2")
const Cursos = ["HTML", "CSS", "Javascript", "PHP", "React", "MySQL", "Angular"]
const Bnt_Cursos_Selecionados = document.querySelector("#Btn_Curso_Selecionado")
const Btn_Remover_Curso = document.querySelector("#Btn_Remover_Curso")
const Btn_Adicionar_Novo_Curso_Antes = document.querySelector("#Btn_Adicionar_Novo_Curso_Antes")
const Campo_adicionar_Novo_Curso = document.querySelector("#Nome_Curso")
const Btn_Adicionar_Novo_Curso_Depois = document.querySelector("#Btn_Adicionar_Novo_Curso_Depois")


//Funcao para desmarcar o curso selecionado
const Desmarcar_Curso_Selecionado=()=>{
    const Todos_Selecionados = [...document.querySelectorAll(".selecionado")]
    Todos_Selecionados.map((el)=>{
      el.classList.remove("selecionado")
    })

}


//Funcao Adicionando os cursos e estilazando eles
let indice = 0
const Adicionar_Novo_Curso=(curso)=>{

    const Novo_Elemento = document.createElement("div")
    Novo_Elemento.setAttribute("id", `c ${indice}`)
    Novo_Elemento.setAttribute("class", "curso c1")
    Novo_Elemento.innerHTML = curso
    Novo_Elemento.addEventListener("click", (evt)=>{
        Desmarcar_Curso_Selecionado()
        evt.target.classList.toggle("selecionado")
    })

    return Novo_Elemento
}


//Chamando a funcao de adição
Cursos.map((el)=>{
    const Novo_Elemento = Adicionar_Novo_Curso(el)
    Caixa_Curso.appendChild(Novo_Elemento)
    indice ++  
})



//Funcao para caso o campo radio esteja vazio
const Campo_Vazio=()=>{
   const C_S = Curso_selecionado()
     if(C_S.length == 0){
        let campVazio= `${window.alert("[ERRO**] Selecione um curso!!!")} ${console.log("[ERRO**] Selecione um curso!!!")}`
     return campVazio
     } 
}




//Funcao Seletor para saber qual radio esta marcado como checked 
const Curso_selecionado=()=>{
    const Curso_selecionado = [...document.querySelectorAll(".selecionado")]
    return Curso_selecionado[0]
}



//Funcao Botão para  selecionar curos  
Bnt_Cursos_Selecionados.addEventListener("click", (evt) => {
    //Recebendo o radio da função selecionado e depois tratando ele neste butao
    const C_S = Curso_selecionado()
    const Camp_Vazio = Campo_Vazio()
    if(Camp_Vazio){
    
}   else{
    window.alert(`Curso selecionado: ${C_S.textContent}`)
}
    //Outra forma de pegar o texto da div
    // const Curso_selecionado = Radio_Selecionado.parentNode.parentNode.firstChild.textContent  


})




//Funcao Botão para remover cursos
Btn_Remover_Curso.addEventListener("click", (evt) => {

    //Recebendo o radio da função selecionado() e depois tratando ele neste butao
    const C_S = Curso_selecionado()
    const Camp_Vazio = Campo_Vazio()
    if(Camp_Vazio){
        
}   else{
    C_S.remove()
}
})



//Funcao Botão adicionar novo curso
Btn_Adicionar_Novo_Curso_Antes.addEventListener("click", (evt)=>{
  
    
    if( Campo_adicionar_Novo_Curso.value.length === 0 ){
        window.alert("[ERRO!!!] Preencha o campo para adicionar novo curso!")
     console.log("[ERRO!!!] Preencha o campo para adicionar novo curso!")   
}   else{
    const C_S = Curso_selecionado()
    let Nome_Curso = Campo_adicionar_Novo_Curso.value
    let Novo_Curso = Adicionar_Novo_Curso(Nome_Curso)
    Caixa_Curso.insertBefore(Novo_Curso, C_S )
      
}

})

Btn_Adicionar_Novo_Curso_Depois.addEventListener("click", ()=>{
  const C_S = Curso_selecionado()
    
    if( Campo_adicionar_Novo_Curso.value.length === 0 ){
        window.alert("[ERRO!!!] Preencha o campo para adicionar novo curso!")
     console.log("[ERRO!!!] Preencha o campo para adicionar novo curso!")   
}   else{
    
    let Nome_Curso = Campo_adicionar_Novo_Curso.value
    let Novo_Curso = Adicionar_Novo_Curso(Nome_Curso)
    Caixa_Curso.insertBefore(Novo_Curso, C_S.nextSibling)
      
}  

})



