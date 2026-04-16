const Caixa_Curso = document.querySelector("#Caixa_Cursos")
const Bnt_C = [...document.querySelectorAll(".curso")]
const c1_2 = document.querySelector("#c1_2")
const Cursos = ["HTML", "CSS", "Javascript", "PHP", "React", "MySQL", "Angular"]
const Bnt_Cursos_Selecionados = document.querySelector("#Btn_Curso_Selecionado")
const Btn_Remover_Curso = document.querySelector("#Btn_Remover_Curso")
const Btn_Adicionar_Novo_Curso = document.querySelector("#Btn_Adicionar_Novo_Curso")
const Campo_adicionar_Novo_Curso = document.querySelector("#Nome_Curso")



//Funcao Adicionando os cursos e estilazando eles
const Adicionar_cursos=(curso_adicionado)=>{
    Cursos.push(curso_adicionado)
    Cursos.map((el, chave) => {
        const Novo_Elemento = document.createElement("div")
        Novo_Elemento.setAttribute("id", `c ${chave}`)
        Novo_Elemento.setAttribute("class", "curso c1")
        Novo_Elemento.innerHTML = el
    
        const comandos = document.createElement("div")
        comandos.setAttribute("class", "comandos")
    
        const rb = document.createElement("input")
        rb.setAttribute("type", "radio")
        rb.setAttribute("name", "rb_cursos")
    
        comandos.appendChild(rb)
        Novo_Elemento.appendChild(comandos)
        Caixa_Curso.appendChild(Novo_Elemento)
    
    })
}
Adicionar_cursos()

//Funcao para caso o campo radio esteja vazio
const Campo_Vazio=()=>{
   const Radio_Selecionado = [...document.querySelectorAll("input[name=rb_cursos]:checked")]

     if(Radio_Selecionado.length == 0){
        let campVazio= `${window.alert("[ERRO**] Selecione um curso!!!")} ${console.log("[ERRO**] Selecione um curso!!!")}`
     return campVazio
     } 

}


//Funcao Seletor para saber qual radio esta marcado como checked 
const Radio_Selecionado = () => {
    const Todos_Radios = [...document.querySelectorAll("input[type=radio]")]

    const Radio_Selecionado = Todos_Radios.filter((ele) => {
        return ele.checked
    })
    return Radio_Selecionado[0]
}



//Funcao Botão para  selecionar curos  
Bnt_Cursos_Selecionados.addEventListener("click", (evt) => {
    //Recebendo o radio da função selecionado e depois tratando ele neste butao
    const RS = Radio_Selecionado()
    const Camp_Vazio = Campo_Vazio()
    if(Camp_Vazio){

}   else{

    const Curso_selecionado = RS.parentNode.parentNode.textContent
    window.alert(`Curso selecionado: ${Curso_selecionado}`)
}
    //Outra forma de pegar o texto da div
    // const Curso_selecionado = Radio_Selecionado.parentNode.parentNode.firstChild.textContent  


})




//Funcao Botão para remover cursos
Btn_Remover_Curso.addEventListener("click", (evt) => {

    //Recebendo o radio da função selecionado() e depois tratando ele neste butao
    const RS = Radio_Selecionado()
    const Camp_Vazio = Campo_Vazio()
    if(Camp_Vazio){

}   else{
    let Curso_selecionado = RS.parentNode.parentNode

    Caixa_Curso.removeChild(Curso_selecionado)
}
})



//Funcao Botão adicionar novo curso
Btn_Adicionar_Novo_Curso.addEventListener("click", (evt)=>{

    let campo_novo_curso = Campo_adicionar_Novo_Curso.value
    
    if( campo_novo_curso.value.length === 0 ){
        window.alert("[ERRO!!!] Preencha o campo para adicionar novo curso!")
        console.log("[ERRO!!!] Preencha o campo para adicionar novo curso!")   
}   else{

        Adicionar_cursos(campo_novo_curso)
      
}

})



