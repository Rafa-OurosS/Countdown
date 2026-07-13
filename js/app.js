const datetime = document.querySelector("input");
const counter = document.querySelector("#counter");
const button = document.querySelector("button")

let interval;

/*

O que ainda falta fazer:

1 - Aparecer o contador no título da guia (FEITO)

2 - Colocar pra ele sempre puxar a data do dia atual

3 - Não deixar que o usuário consiga colocar um horário anterior ao atual

*/

button.addEventListener("click", () => {
    clearInterval(interval);

    if (datetime.value === "") {
        counter.textContent = "Insira uma data e hora.";
        return;
    }

    const finalDate = new Date(datetime.value);

    interval = setInterval(() => {
        
        const now = new Date();

        const difference = finalDate - now;

        if (difference <= 0) {
            clearInterval(interval);
            counter.textContent = "Timer Encerrado.";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))

        const seconds = Math.floor((difference % (1000 * 60)) / 1000)

        const timer = `${days}d ${hours}h ${minutes}m ${seconds}s`

        counter.textContent = timer

        document.title = `${timer} | Countdown`
    
    }, 1000)

})