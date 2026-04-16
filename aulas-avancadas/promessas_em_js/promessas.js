const caixa = document.querySelector("#res")
const Bnt_Detectar = document.querySelector("#Bnt_Detectar")
caixa.innerHTML = "Ocioso"

const F_promessa = () => {
    let p = new Promise((resolve, reject) => {
        let resultado = true
        let tempo = 3000
        setTimeout(() => {
            if (resultado) {
                resolve("Deu certo")
            } else {
                reject("Deu errado")
            }
        }, tempo)
    })
    return p
}
Bnt_Detectar.addEventListener("click", () => {
    caixa.innerHTML = "Processando..."
    F_promessa()
        .then((retorno) => {
            caixa.innerHTML = retorno
            caixa.classList.remove("error")
            caixa.classList.add("ok")
        })
        .catch((retorno) => {
            caixa.innerHTML = retorno
            caixa.classList.remove("ok")
            caixa.classList.add("error")
        })
})