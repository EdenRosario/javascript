const Bnt_Imprimir = document.querySelector("#Bnt_Imprimir")

const Versao_Impressora=()=>{
    const conteudo = document.querySelector("#Tabela").innerHTML
    const estilo = `
    table {width:100%; font: 25px Calibri;}
    table, th, td {
        
        display:flex;
        border:solid 2px #888;
        border-collapse:collapse;
        padding: 4px 8px;
        text-align: center;
    }
`
    const win = window.open('','','height=700, width=700')
    const doc = win.document
    const head = doc.createElement('head')
    const title = doc.createElement('title')
    title.innerHTML = 'Exercico printer'
    const style = doc.createElement('style')
    style.innerHTML = estilo

    head.appendChild(title)
    head.appendChild(style)
    
    const body = doc.createElement('body')
    const div = doc.createElement('div')
    div.innerHTML = conteudo 
    body.appendChild(div)

    const html = doc.createElement('html')
    html.appendChild(head)
    html.appendChild(body)

    doc.documentElement.replaceWith(html)

  win.print()
}

Bnt_Imprimir.addEventListener("click",()=>{
    Versao_Impressora()
})