class Config_Carro_Padrao{
    constructor(nome, portas, lugares){
        this.nome = nome
        this.portas = portas
        this.lugares = lugares
        if(this.lugares < 0){
            this.tipo = "tipo a definir"
        }else if(this.lugares > 0 && this.lugares <= 4){
            this.tipo = "Carro normal"
        }else if(this.lugares > 4 && this.lugares <=8){
            this.tipo = "Carro familia/passeio"
        }else{
            this.tipo = "Veiculo de transporte de passageiros"
        }
    }
    getNome = function(){
        return this.nome
    }
    getPortas = function(){
        return this.portas
    }
    getLugares = function(){
        return this.lugares
    }
    getTipo = function(){
        return this.tipo
    }

    Info(){
        return[
            this.getNome(),
            this.getPortas(),
            this.getLugares(),
            this.getTipo()
        ]
    }
}

class Veiculo extends Config_Carro_Padrao{
    constructor(nome, portas, lugares, velMin){
        super(nome, portas, lugares)
        this.chave = 2
        this.velMin = velMin
        if(this.velMin == 60){
            this.velmax = 120
        }else if(this.velMin == 80){
            this.velmax = 140
        }
    }
    getVelmin = function(){
        return this.velMin

    }
    getVelmax = function(){
        return this.velmax
    }
    
    Info(){
        if(this.chave == 1){
            return super.Info()  
        }else{
            return[
                this.getVelmin(),
                this.getVelmax()
            ]
        }
    }
}
const Onibus = new Veiculo("Mercedez Coletivo", 6, 24, 80)
const Gol_Quadrado = new Veiculo("Gol Quadrado", 2, 4, 60)

console.log(Gol_Quadrado.Info())

console.log(Onibus.Info())