const Nave=function(energia){
        this.energia = energia
        this.disparos = 100
}

const Nave1 = new  Nave(100)

Nave.prototype.vidas = 3
Nave.prototype.Disparar = function(){
    if(this.disparos > 0){
        this.disparos --
    }
}
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar()
Nave1.Disparar() 
console.log(Nave)
console.log(Nave1)
console.log(Nave1.disparos)