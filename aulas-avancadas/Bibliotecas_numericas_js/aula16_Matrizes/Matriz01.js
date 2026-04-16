const caixa = document.querySelector("#Caixa")
let selecionado = document.querySelector("#resp")
let cores =["Amarelo", "Verde", "Azul", ["Claro", "Medio", "Escuro"]]
let cursos =["Java", "Html", "Javascript", cores]


//adiciona e remove na ultima posição
//cursos.pop()
// cursos.push("MySQL")

//adiciona e remove na primeira posição
//cursos.unshift("POO")
//cursos.shift()
console.log(cursos[3][3][1])
//Ele referenciou a terceira posição do vetor cursos que é o cores, depois referencio a terceira posição do cores que este vetor ["Claro", "Medio", "Escuro"] e depois referenciou o elemento desejado dentro dele 

// cursos[3] > cores[3] > [1] = "Medio"
cursos.map((elemento)=>{
    const p = document.createElement("p")
    p.innerHTML = elemento
    caixa.appendChild(p)
})
selecionado = cursos[2]
selecionado+= cursos[3][0]
selecionado+= cursos[3][3][1]
console.log(selecionado)