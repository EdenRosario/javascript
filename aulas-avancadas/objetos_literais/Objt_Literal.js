const Bnt_Add_Objetos = document.querySelector("#Bnt_Add_Objetos")
const Div_res = document.querySelector("#I_Res")


let Computadores = []
let Objtos_Criados=[]
const Criar_Objeto_Computador=()=>{
    const Porcessador = document.querySelector("#I_Porcessador").value
    const Placa_de_Video = document.querySelector("#I_Placa_de_Video").value
    const Memoria_ROM = document.querySelector("#I_Memoria_ROM").value
    const Memoria_RAM = document.querySelector("#I_Memoria_RAM").value

    const Computador = {
        CPU: Porcessador,
        GPU: Placa_de_Video,
        M_RAM: Memoria_RAM,
        M_ROM: Memoria_ROM,

        Exibir_Computadores: function () {
            let conteudo = `
            Computador de identificação ${this.id}<br>
            Placa de Video "GPU": <strong> ${this.GPU}</strong><br>
            Processador "CPU": <strong>${this.CPU}</strong><br>
            Armazenamento externo do Computador "M_ROM": <strong>${this.M_ROM}</strong><br>
            Armazenamento interno do Computador "M_RAM":<strong> ${this.M_RAM}</strong>
        `
            return conteudo
        },
        getCPU:function(){
            return this.CPU
        },
        getGPU:function(){
            return this.GPU
        },
        getM_RAM:function(){
            return this.M_RAM
        },
        getM_ROM:function(){
            return this.M_ROM
        },
        A_Informacoes:function(){
                return[
                    `Processador: ${this.getCPU()}`,
                    `Placa de video: ${this.getGPU()}`,
                    `Memoria RAM: ${this.getM_RAM()}`,
                    `Memoria ROM: ${this.getM_ROM()}`,
                ]
        }
        
    }
    Computador["Monitor"]="22pol"//Metodo para adicionar uma propriedade ao objeto
    Computador.Placa_Mae ="Auros B550M"//Metodo para adicionar uma propriedade ao objeto

    //Forma de obter varios objetos em 1 só
    const Ob1 = {objt1:'1',}
    const Ob2 = {objt2:'2',}
    const Ob3 = {objt3:'3',}
    const Ob4= {objt4:'4',}
    delete(Ob3.objt3)//deletar propriedades de um objeto
    
    const Objt5 = Object.assign(Ob1,Ob2,Ob3,Ob4)
    console.log(Objt5)

    // Forma de seta um objeto já criado como se fosse uma classe
    const C2 = Object.create(Computador)

    const c1 = Object.assign({}, Computador)
    let info = C2.A_Informacoes()
    Div_res.innerHTML = ""
    Computadores.push(info)
    const Objt = document.createElement("div")
    Objt.setAttribute("class", "Objeto")
    Computadores.map((el)=>{
        Objt.innerHTML = el
        Div_res.appendChild(Objt)
    })
    return Computador.A_Informacoes()
}
Bnt_Add_Objetos.addEventListener("click", () => {
    const Objeto = Criar_Objeto_Computador()
    Objtos_Criados.push(Objeto)
    console.log(Objtos_Criados)
})