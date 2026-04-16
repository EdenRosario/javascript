const Url = document.querySelector("#I_Url")
const Bnt_Enviar = document.querySelector("#Bnt_Enviar")

Bnt_Enviar.addEventListener("click",(evt)=>{
    // window.location.replace("https://www.google.com.br")//Deleta a URL corrente do historico
    // window.location = "https://www.google.com.br"
    // window.location.assign("https://www.google.com.br")//Não deleta a URL corrente do historico
    // window.history.back()//volta a pagina
    // window.history.forward()//proxima pagina
    // window.history.go(2)//navega por mais de 1 pagina(dependendo da sua necessidade)
    window.location = Url.value
})