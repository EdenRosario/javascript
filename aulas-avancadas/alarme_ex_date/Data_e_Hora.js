
const Res_Relogio = document.querySelector("#res_relogio")
const Res_Calendario = document.querySelector("#res_calendario")
const Btn_Ativar = document.querySelector("#btn_ativar")
const Bnt_Parar = document.querySelector("#bnt_parar")
const Valor = document.querySelector("#tmp_alarme")
const Res_Alarme = document.querySelector("#hora_alarme")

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
