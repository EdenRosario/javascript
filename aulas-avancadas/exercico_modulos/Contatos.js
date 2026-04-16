import { contatos } from "./Banco_de_Dados.js";

const Contato = {
    getTodosContatos: function () {
        return contatos
    },
    getContato: function (i_cont) {
        return contatos[i_cont]
    },
    addcontatos: function (novoContato, destinoDOM) {
        const cont = {
            nome: novoContato.nome,
            telefone: novoContato.telefone,
            email: novoContato.email
        }
        contatos.push(cont)
        this.renderizar(destinoDOM)
    },

    removercontato: function (index, destinoDOM) {
        contatos.splice(index, 1)
        this.renderizar(destinoDOM)
    },
    
    renderizar: function (destinoDOM) {
        destinoDOM.innerHTML = ""
        contatos.forEach((el, ind) => {

            const div = document.createElement("div")
            div.setAttribute("class", "contato")
            div.setAttribute("id", `Objeto ${ind}`)

            const p_nome = document.createElement("p")
            p_nome.innerHTML = el.nome

            const p_telefone = document.createElement("p")
            p_telefone.innerHTML = el.telefone

            const p_email = document.createElement("p")
            p_email.innerHTML = el.email

            let img = document.createElement("img")
            img.setAttribute("class", "img_lixeira")
            img.setAttribute("src", "./img/lixeira.svg")
            img.setAttribute("data-index", ind)

            img.addEventListener("click",(evt)=>{
                const idx = parseInt(evt.target.getAttribute("data-index"))
                this.removercontato(idx,destinoDOM)
            })
            div.appendChild(p_nome)
            div.appendChild(p_telefone)
            div.appendChild(p_email)
            div.appendChild(img)
            destinoDOM.appendChild(div)

        })
}
}


export default Contato
