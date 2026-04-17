const Matriz = [[[1, 2, 3, 4], [7, 10, 20, 40], [7, 10, 20, 40]],
[[10, 22, 3, 11], [6, 8, 9, 4, 1], [7, 10, 20, 40]],
[[1, 2, 3, 4], [7, 10, 20, 40], [7, 10, 20, 40]]]


const DestricharPrimeiroIndice = () => {

    let vetor0 = []

    //primeiro indice            
    const matrizIndice0 = Matriz[0]

    //arrays dos indices primeiro indice da matriz

    const arraysIndice0_matriz0 = matrizIndice0[0]
    const arraysIndice1_matriz0 = matrizIndice0[1]
    const arraysIndice2_matriz0 = matrizIndice0[2]

    arraysIndice0_matriz0.forEach((n, i) => {

        vetor0.push(n)
    })


    arraysIndice1_matriz0.forEach((n, i) => {

        vetor0.push(n)
    })


    arraysIndice2_matriz0.forEach((n, i) => {

        vetor0.push(n)
    })

    return vetor0
}

// -----------------------------------------------------------------------------

const DestricharSegundoIndice = () => {

    let vetor1 = []

    //segundo indice

    const matrizIndice1 = Matriz[1]

    const arraysIndice0_matriz1 = matrizIndice1[0]
    const arraysIndice1_matriz1 = matrizIndice1[1]
    const arraysIndice2_matriz1 = matrizIndice1[2]


    //arrays do segundo indice da matriz
    arraysIndice0_matriz1.forEach((n, i) => {

        vetor1.push(n)
    })

    arraysIndice1_matriz1.forEach((n, i) => {

        vetor1.push(n)
    })

    arraysIndice2_matriz1.forEach((n, i) => {

        vetor1.push(n)
    })

    return vetor1
}

//----------------------------------------------------------------------


const DestricharTerceiroIndice = () => {

    let vetor2 = []
    //terceiro indice

    const matrizIndice2 = Matriz[2]

    const arraysIndice0_matriz2 = matrizIndice2[0]
    const arraysIndice1_matriz2 = matrizIndice2[1]
    const arraysIndice2_matriz2 = matrizIndice2[2]


    //arrays do terceiro indice da matriz

    arraysIndice0_matriz2.forEach((n, i) => {

        vetor2.push(n)
    })

    arraysIndice1_matriz2.forEach((n, i) => {

        vetor2.push(n)
    })

    arraysIndice2_matriz2.forEach((n, i) => {

        vetor2.push(n)
    })

    return vetor2

}


const todosValores = () => {
    let todosValores = []

    let matriz0 = DestricharPrimeiroIndice()
    let matriz1 = DestricharSegundoIndice()
    let matriz2 = DestricharTerceiroIndice()

    matriz0.forEach((vel) => {
        todosValores.push(vel)
    })

    matriz1.forEach((vel) => {
        todosValores.push(vel)
    })

    matriz2.forEach((vel) => {
        todosValores.push(vel)
    })

    return todosValores
}


const valoresPar = () => {
    let pares = []
    const valores = todosValores()

    valores.forEach((n) => {
        if (n % 2 == 0) {
            pares.push(n)
        }
    })

    console.log("PARES")
    pares.forEach((pares) => {
        console.log(pares)
    })

    return pares
}

valoresPar()

const valoresImpar = () => {
    let impares = []

    const valores = todosValores()

    valores.forEach((n) => {
        if (n % 2 != 0) {
            impares.push(n)
        }
    })

    console.log("IMPARES")
    impares.forEach((impares) => {
        console.log(impares)
    })

    return impares
}

valoresImpar()


const somaTotal = ()=>{
    let soma = 0

    const valores = todosValores()

    valores.forEach((vel)=>{
        soma = soma + vel
    })

    console.log("SOMA TOTAL DOS VALORES DENTRO DA MATRIZ")
    console.log(soma)
}

somaTotal()

const menorValor = ()=>{

    let menor = Infinity
    
    const valores = todosValores()

    valores.forEach((vel)=>{
        if(vel <= menor){
            menor = vel
        }

    })

    console.log("MENOR VALOR DA MATRIZ")
    console.log(menor)

}

menorValor()

const maiorValor = ()=>{
    let maior = 0
    const valores = todosValores()

    valores.forEach((vel)=>{
        if(vel >= maior){
            maior = vel
        }
    })

    console.log("MAIOR VALOR DA MATRIZ")
    console.log(maior)
}
