// import { Cursos} from "./Modulo.js";
// import { Faculdade } from "./Modulo.js";
// import Curso_por_Posicao from "./Modulo.js"; //sempre obter a funcao padrão sem usar chaves{}
import * as M_Cursos from "./Modulo.js" //forma de importar todas as propriedades e metodos do modulo
// o metodo as serve para renomear e * serve para pegar todos

console.log(`Faculdades ${M_Cursos.Faculdade}<br>Cursos${M_Cursos.Cursos}`) //forma de usar M_Cursos.Cursos use o ponto como se fosse um objeto

let Info = `Faculdades ${M_Cursos.Faculdade}<br>Cursos${M_Cursos.Cursos} <br> Curso na posicao ${M_Cursos.default()}`// para usar a funcao padrão basta chamar M_Cursos.default()

document.querySelector("#Bnt_Definir").addEventListener("click",(evt)=>{
    document.querySelector("#Res").innerHTML = Info
})
