const Bnt_Aud_Upload = document.querySelector("#Aud_Upload")
document.querySelector("#File_Name").innerHTML = "Nenhum arquivo selecionado"
const Nome_do_Arquivo = document.querySelector("#File_Name")
const Bnt_Definir_Alarme = document.querySelector("#Bnt_Definir_Alarme")
let Array_Objtos = JSON.parse(localStorage.getItem('arrayObjetos')) || []

//formatar o botao de enviar arquivo
let innerHTML_do_Arquivo = null 
let Base_64_Audio = null
const Enviar_Arquivo = () => {
    if (Bnt_Aud_Upload.files.length > 0) {
        Nome_do_Arquivo.innerHTML = Bnt_Aud_Upload.files[0].name
        innerHTML_do_Arquivo = Bnt_Aud_Upload.files[0].name
    } else {
        Nome_do_Arquivo.innerHTML = "Nenhum arquivo selecionado"
    }

    const arquivo = Bnt_Aud_Upload.files[0]
    const reader = new FileReader()

    reader.onload = (e) => {
        Base_64_Audio = e.target.result
        console.log(`Audio pronto`)

        document.dispatchEvent(new Event("audioCarregado"))
    }

    reader.readAsDataURL(arquivo)

}

const Desabilar_input = () => {
    const Arquivo_Input = document.querySelector("#Aud_Upload")
    const Radios = Array.from(document.querySelectorAll('input[type="radio"]'))

    const Radio_Selecionado = Radios.some((el) => {
        return el.checked
    })
    if (Radio_Selecionado) {
        Arquivo_Input.disabled = true
    } else {
        Arquivo_Input.disabled = false
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const Radios = document.querySelectorAll('input[type="radio"]');

    Desabilar_input()

    Radios.forEach((radio) => {
        radio.addEventListener("change", () => {
            Desabilar_input()
        })
    })
})

document.addEventListener("audioCarregado", () => {
    const Todos_os_Radios = document.querySelectorAll('input[type="radio"]')

    Todos_os_Radios.forEach((radio) => {
        radio.disabled = true
    })
    console.log("Todos os radios já foram desabilitados")

})

Bnt_Aud_Upload.addEventListener("change", (evt) => {
    Enviar_Arquivo()
})

const Habilitar_Radios = () => {
    const Arquivo_Input = document.querySelector("#Aud_Upload")
    Arquivo_Input.value = "";
    document.querySelector("#File_Name").innerHTML = "Nenhum arquivo selecionado"

    const Todos_os_Radios = document.querySelectorAll('input[type="radio"]')

    Todos_os_Radios.forEach((radio) => {
        radio.disabled = false
    })

}

//formatar o calendario
const timepicker = flatpickr("#time", {
    enableTime: true,
    noCalendar: true,
    dateFormat: "H:i",  // Formato de hora (24h)
    time_24hr: true
});

const Construir_Alarme = () => {
    let tipo_som = ""
    const Hora_Alarme = document.querySelector("#time").value
    const Calendario = document.querySelector("#Calendario").value
    const Todos_os_Radios = [...document.querySelectorAll('input[type="radio"]')]

    if (Todos_os_Radios[0].checked) {
        tipo_som = "padrao"
    } else if (Todos_os_Radios[1].checked) {
        tipo_som = "ninar"
    }else{
        tipo_som = innerHTML_do_Arquivo
    }

    const Alarme_Data = {
        hora: Hora_Alarme,
        calendario: Calendario,
        tipoSom: tipo_som,

        getHora: function () {
            return this.hora
        },
        getTipo_Som: function () {
            return this.tipoSom
        },
        getCalendario: function () {
            return this.calendario
        },
        Objetos_Info: function () {
            return [
                this.getHora(),
                this.getCalendario(),
                this.getTipo_Som()
            ]
        }
    };
    let Info_Alarme = Alarme_Data.Objetos_Info()

    const Limite_Maximo = 3

    if (Array_Objtos.length >= Limite_Maximo) {
        Array_Objtos.shift()
    }

    Array_Objtos.push(Info_Alarme)

    localStorage.setItem("arrayObjetos", JSON.stringify(Array_Objtos))

    localStorage.setItem("alarme", JSON.stringify(Info_Alarme))

    console.log(Array_Objtos)
    console.log(localStorage.getItem("arrayObjetos"))
}

const Validar_Campos = () => {
    const Relogio = document.querySelector("#time").value
    const Calendario = document.querySelector("#Calendario").value
    const Todos_os_Radios = [...document.querySelectorAll('input[type="radio"]')]
    const Arquivo_Input = document.querySelector("#Aud_Upload").value

    if ((Relogio <= 0) || (Calendario <= 0)) {
        window.alert("[ERRO!!!] Selecione os campos necessarios para poder definir um alarme")
        console.error("PREENCHEA OS CAMPOS !!!!")
        return;
    } else if (!Todos_os_Radios[0].checked && !Todos_os_Radios[1].checked && Arquivo_Input <= 0) {
        window.alert("[ERRO!!!] Selecione os campos necessarios para poder definir um alarme")
        console.error("PREENCHEA OS CAMPOS !!!!")
    }
}

const Definir_alarmes = () => {

    if (Base_64_Audio) {
        localStorage.setItem("som_personalizado", JSON.stringify(Base_64_Audio))
        console.log("Audio salvo no LocalStorage", Base_64_Audio)
    } else {
        console.log("Nenhum audio salvo")
    }
    Construir_Alarme()
    Habilitar_Radios()
    location.reload(true)
}

Bnt_Definir_Alarme.addEventListener("click", () => {
    Validar_Campos()
    Definir_alarmes()
})

