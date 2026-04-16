import Obj_Cursos from './Modulo.js'
const Res = document.querySelector("#Res")
document.querySelector("#Bnt_Definir").addEventListener("click",(evt)=>{
    Res.innerHTML = Obj_Cursos.getTodosCursos()
})