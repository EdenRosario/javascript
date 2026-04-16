class Npc{
    static alerta = false
    constructor(energia){
        this.energia = energia
    }
    Info=function(){
        console.log(`Energia: ${this.energia}`)
        console.log(`Alerta ${Npc.alerta ? "Sim" : "Não"}`)
    }
    static alertar=function(){
        Npc.alerta =true
    }
}

const Jogador1 = new Npc(1000)
const Jogador2 = new Npc(200)
const Jogador3 = new Npc(3000)
Npc.alertar()
Jogador1.Info()
Jogador2.Info()
Jogador3.Info()