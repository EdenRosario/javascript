const Curso={
    nome: "Javascript",
    grau: "completo",
    ensino:"EAD",
    modulos:{
        modulo1:"introdução",
        modulo2:"variaves",
        modulo3:"orientação a objetos"
    }
}
const S_Json_Curso = JSON.stringify(Curso)
console.log(S_Json_Curso)
console.log("------------------------------")
const O_Json_Curso = JSON.parse(S_Json_Curso)
console.log(O_Json_Curso)
