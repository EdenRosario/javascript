document.addEventListener("DOMContentLoaded",()=>{
    const Bnt_Imprimir = document.querySelector("#Bnt_Imprimir")
    Bnt_Imprimir.addEventListener("click",()=>{
        const Tabela = document.querySelector("#Tabela")
        if(!Tabela){
            console.log("elemento com ID 'Tabela' não encontrado")
            return;
        }
        const ConteudoHTML = `
            <html>
                <head>
                    <title> Exercicio de Impressão</title>
                    ${estilo}
                </head>
                <body>
                    ${Tabela.innerHTML}
                </body>
            </html>            
        `;

        const Janela_Impressao = window.open("", "", "height=700, width=700")

        if(Janela_Impressao){
            Janela_Impressao.document.write(ConteudoHTML)
            Janela_Impressao.document.close()
            Janela_Impressao.print()
        }else{
            alert("Não foi possivel imprimir")
        }
    })
})
