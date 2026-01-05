let container = document.getElementById("resultado");

function tabuada() {

    container.innerHTML = "";
    let num = document.getElementById("num_tabuada").value;
    let input = document.getElementById("num_tabuada");

    if (num == "" || num < 1 || num > 10){

        
        let paragrafo = document.createElement("p");
        paragrafo.textContent = "Informe um valor válido";
        container.appendChild(paragrafo);
        input.focus();
        input.value = "";
        

    }else {

        for (let i = 0; i <= 10; i++){
            let paragrafo = document.createElement("p");
            paragrafo.textContent = `${num} x ${i} = ${num * i}`;
            container.appendChild(paragrafo);
            input.focus();
            input.value = "";
        }

    }
    

}