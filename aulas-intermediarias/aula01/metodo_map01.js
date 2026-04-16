// const cursos = ['html/css','javascript','react','angular']
// cursos.map((elementos, posicao)=>{
// console.log(`Curso de ${elementos} na posição ${posicao}`)
// })
// let elementos= document.getElementsByTagName('div')
// elementos = [...elementos]
// const resultado = elementos.map((el, pos)=>{
//  el.innerHTML = `Funcionou ${pos}`
// })
// let elementos = document.getElementsByTagName("div")
// const resposta = Array.prototype.map.call(elementos,({innerHTML})=>innerHTML)
// console.log(resposta)
const converter_num=(ele)=>{
return parseInt(ele)
}
const dobrar_num=(ele)=>{
    return ele * 2
}
const par_ou_impar=(ele)=>{
 return ( ! (ele%2) ? 'par': 'impar')
}

const elementos = ['1', '2', '3', '4'].map(par_ou_impar)
console.log(elementos)
