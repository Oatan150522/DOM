const boton = document.querySelector(".boton")
const textarea = document.querySelector(".CampText")
const mensajeSalida = document.querySelector(".salida")

boton.addEventListener("click", () => {
    let valor = textarea.value;
    if (!valor.trim()){
        alert("Esta vacio")
    }

    if (textarea){
        const p = document.createElement("p")
        p.textContent= valor;
        mensajeSalida.append(p)
    }
    textarea.value = ""
})