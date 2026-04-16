import { contatos } from './Banco_de_Dados.js'
import c from './Contatos.js'
const Bnt_Gravar = document.querySelector("#Bnt_Gravar")
const Lista_de_Contatos = document.querySelector("#Lista_de_Contatos")
const Btns_Lixeiras = document.querySelectorAll(".img_lixeira")

const Criar_Contatos_DOM=()=>{
    const cont = {
        nome:document.querySelector("#f_nome").value,
        telefone:document.querySelector("#f_telefone").value,
        email:document.querySelector("#f_email").value
    }

    c.addcontatos(cont,Lista_de_Contatos)
}


Bnt_Gravar.addEventListener("click",()=>{
    Criar_Contatos_DOM()
})






