// ANIMAÇÃO DOS PRODUTOS AO ROLAR


const cards = document.querySelectorAll(".card");


const observer = new IntersectionObserver((entries) => {


    entries.forEach(entry => {


        if(entry.isIntersecting){


            entry.target.classList.add("mostrar");


        }


    });



}, {

    threshold: 0.2

});



cards.forEach(card => {


    observer.observe(card);


});






// BOTÃO EXPLORAR SABORES


const botao = document.querySelector(".hero button");



botao.addEventListener("click", () => {


    document
    .querySelector("#produtos")
    .scrollIntoView({

        behavior:"smooth"

    });


});







// MODAL DOS PRODUTOS



function abrirProduto(imagem, nome, descricao, preco){



    const modal = document.getElementById("modal");



    modal.style.display = "flex";



    document.getElementById("modal-img").src =
    "images/" + imagem;



    document.getElementById("modal-nome").innerHTML =
    nome;



    document.getElementById("modal-desc").innerHTML =
    descricao;



    document.getElementById("modal-preco").innerHTML =
    preco;



}






// FECHAR NO X



document.querySelector(".fechar").onclick = function(){



    document.getElementById("modal").style.display = "none";



};







// FECHAR CLICANDO FORA



window.onclick = function(event){



    const modal = document.getElementById("modal");



    if(event.target == modal){



        modal.style.display = "none";



    }


}
function comprar(){

    window.location.href = "agradecimento.html";

}