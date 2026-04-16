const idade = [15,16,17,14,20,21,18,19,22]

const maior = idade.filter((val)=>{
    let res = ((val >=18) ? true: false)
    return res
})
console.log(maior)