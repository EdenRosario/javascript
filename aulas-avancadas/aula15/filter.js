const idade = [25,60,14,17,15,20,31]
const maior18 = idade.filter((val)=>{
  let res =  ((val >= 18) ? true: false )
  return res
})

const menor18 = idade.filter((val)=>{
    let res = ((val < 18) ? true: false)
    return res
})

console.log(`idades: ${idade}`)
console.log(`idade maior ${maior18}`)
console.log(`menor menor ${menor18} `)