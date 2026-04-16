const Bnt_Alert = document.querySelector("#Bnt_Alert")
const Bnt_Confirm = document.querySelector("#Bnt_Confirm")
const Bnt_Prompt = document.querySelector("#Bnt_Prompt")

Bnt_Alert.addEventListener("click",()=>{
    const res = alert("Teste")
    console.log(res)
})
Bnt_Confirm.addEventListener("click",()=>{
    const res = confirm("Vc é um robo???")
    console.log(res)
})
Bnt_Prompt.addEventListener("click",()=>{
    const res = prompt("Digite seu nome:", "ex: Eden")
    console.log(res)
})