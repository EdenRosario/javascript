
const Faculdade = ["ADS", "Engenharia de software", "Ciência da computação"]

class Cursos {
    static cursos = ["PHP", "JAVA", "JavaScript"]
    constructor() { }

    static getTodosCursos = () => {
        return this.cursos
    }

    static getCurso=(i_curso)=>{
        return this.cursos[i_curso]
    }

    static addCurso=(novoCurso)=>{
        this.cursos.push(novoCurso)
    }
    static apagarCursos=()=>{
        this.cursos = []
    }   
}

export default Cursos