    const cursos = ['HTML', 'CSS', 'Javascript','React']
    const resposta = cursos.map((elementos, posicao)=>{
        return `<div> Curso de ${elementos} na posição ${posicao}</div>`
    })
    console.log(resposta)
