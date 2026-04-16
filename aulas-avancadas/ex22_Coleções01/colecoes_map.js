const res = document.querySelector("#Resposta")

let Mapa = new Map()

Mapa.set("curso1", "Javascript")
Mapa.set("curso2", "Html")
Mapa.set("curso3", "Css")
Mapa.set("curso4", "React")
Mapa.delete("curso4")

let resp = ''
if(Mapa.has("curso3")){
   resp = `curso encontrado ${Mapa.get("curso3")}` 
}else{
    resp = "curso não encontrado!!"
}
resp += `</br> Tamanho da coleção ${Mapa.size}`
Mapa.forEach((el, index, vetor)=>{
    resp+= `</br> Curso de ${el} chave do curso ${index}`
})
res.innerHTML = resp    
