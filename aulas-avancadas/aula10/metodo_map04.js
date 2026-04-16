const elementos = document.getElementsByTagName('div')
const valores = Array.prototype.map.call(elementos,({innerHTML})=> innerHTML)
console.log(valores)