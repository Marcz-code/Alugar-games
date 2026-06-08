javascript
function alterarStatus(id) {
    let jogo = document.getElementById(`game-${id}`);
    let botao = jogo.querySelector(".dashboard__item__button");
    let imagem = jogo.querySelector(".dashboard__item__img");

    if (botao.classList.contains("dashboard__item__button--return")) {
        botao.classList.remove("dashboard__item__button--return");
        imagem.classList.remove("dashboard__item__img--rented");
        botao.textContent = "Alugar";
    } else {
        botao.classList.add("dashboard__item__button--return");
        botao.textContent = "Devolver";
        imagem.classList.add("dashboard__item__img--rented");
    }
}
