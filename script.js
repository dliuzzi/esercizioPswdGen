const passwordButton = document.getElementById("genPswdBtn")
const boxPassword = document.getElementById("boxPassword")

passwordButton.addEventListener("click", (_ev) => {
    const nome = prompt("Inserisci nome")
    const cognome = prompt("Inserisci cognome")
    const colore = prompt("Inserisci colore preferito")

    let num1
    while (num1 === undefined) {
        let temp = prompt("Inserisci un numero")
        temp = parseInt(temp)
        if (!Number.isNaN(temp)) {
            num1 = temp
        } else {
            alert("Numero invalido, riprova")
        }
    }

    let num2
    while (num2 === undefined) {
        let temp = prompt("Inserisci un numero")
        temp = parseInt(temp)
        if (!Number.isNaN(temp)) {
            num2 = temp
        } else {
            alert("Numero invalido, riprova")
        }
    }

    const mult = num1 * num2

    const password = `${nome}${cognome}${colore}${mult}`

    const p = document.createElement("p")
    p.innerText = password

    const div = document.createElement("div")
    div.className = "boxItem"
    div.appendChild(p)

    boxPassword.appendChild(div)
})