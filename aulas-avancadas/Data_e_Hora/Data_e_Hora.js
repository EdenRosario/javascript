
const Res_Relogio = document.querySelector("#res_relogio")
const Res_Calendario = document.querySelector("#res_calendario")
const Formatar_Exibir_Calendario = () => {
    const Data = new Date()
    let Dia = Data.getDate()
    let Mes = Data.getMonth() + 1
    Dia = (Dia < 10 ? "0" + Dia : Dia)
    Mes = (Mes < 10 ? "0" + Mes : Mes)
    const Data_res = `${Dia}/${Mes}/${Data.getFullYear()} `
    return Data_res
}

const Formatar_Exibir_Relogio = () => {
    const Data = new Date()
    let hora = Data.getHours()
    let minutos = Data.getMinutes()
    let segundos = Data.getSeconds()
    hora = (hora < 10? "0"+hora:hora)
    minutos = (minutos <10 ? "0" + minutos:minutos)
    segundos = (segundos < 10 ? "0"+ segundos:segundos)
    const Horas_res = `${hora}:${minutos}:${segundos}`
    Res_Relogio.innerHTML = Horas_res

}

const Intervalo = setInterval(Formatar_Exibir_Relogio, 1000)

Res_Calendario.innerHTML = Formatar_Exibir_Calendario()