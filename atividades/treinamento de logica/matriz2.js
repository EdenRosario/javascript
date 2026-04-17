const Matriz = [[[1, 2, 3, 4], [7, 10, 20, 40], [7, 10, 20, 40]],
[[10, 22, 3, 11], [6, 8, 9, 4, 1], [7, 10, 20, 40]],
[[1, 2, 3, 4], [7, 10, 20, 40], [7, 10, 20, 40]]]

const analisarMatriz = ()=>{
    let impares = []
    let pares = []
    let soma = 0
    let menor = Infinity
    let maior = 0
    Matriz.forEach(nivel1=>{
        nivel1.forEach(nivel2 =>{
            nivel2.forEach((vel)=>{
                
                if(vel % 2 == 0){
                    pares.push(vel)
                }

                if(vel % 2 != 0){
                    impares.push(vel)
                }

                if(vel <= menor){
                    menor = vel
                }

                if(vel >= maior){
                    maior = vel
                }

                soma = soma + vel
            })
        })
    })

    console.log("PARES")
    pares.forEach((par)=>{
        console.log(par)
    })

    console.log("IMPARES")
    impares.forEach((impar)=>{
        console.log(impar)
    })

    console.log("MENOR VALOR DA MATRIZ")
    console.log(menor)

    console.log("MAIOR VALOR DA MATRIZ")
    console.log(maior)

    console.log("SOMA DOS VALORES DA MATRIZ")
    console.log(soma)
}
analisarMatriz()