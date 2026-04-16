const Button = document.querySelector("#Bnt-dark-mode")
const body = document.querySelector("#corpo")
const Container = document.querySelector("#Container")
const btns = document.querySelector("#btns")


Button.addEventListener("click", () => {

    body.classList.toggle("body_dark")
    Container.classList.toggle("Container_Dark")
    Button.classList.toggle("icon_light_mode")

    body.classList.toggle("body_light")
    Container.classList.toggle("Container_Light")
    Button.classList.toggle("icon_dark_mode")

    if (body.classList.contains("body_dark")) {
        Button.src = "img/light_mode.svg"

    } else {
        Button.src = "img/dark_mode.svg"

    }

})