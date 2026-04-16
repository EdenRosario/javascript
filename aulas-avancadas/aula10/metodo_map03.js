let el = document.getElementsByTagName('div')
el = [...el]
const resultado = el.map((elementos, posisao)=>{
    elementos.innerHTML = `Eden Grosso ${posisao}`
})