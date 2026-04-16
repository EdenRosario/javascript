const Cursos = ["PHP","JAVA","JavaScript"]
const Faculdade = ["ADS", "Engenharia de software", "Ciência da computação"]
export {Cursos, Faculdade}
export default function Curso_por_Posicao(I_curso){
    return Cursos[I_curso]
} // Metodo para tornar uma funcao padrão, mas só pode ser usado uma vez
