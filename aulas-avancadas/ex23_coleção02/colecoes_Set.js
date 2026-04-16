const Resposta = document.querySelector("#Resposta")
let musicas = new Set(["musica01", "musica02", "musica03", "musica04"])

musicas.add("musica04")
musicas.add("musica05")
musicas.delete("musica04")
musicas.forEach((el)=>{
    
    Resposta.innerHTML += `</br> ${el}`
   
})
    