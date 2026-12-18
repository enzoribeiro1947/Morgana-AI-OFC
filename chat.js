// ===========================
// ELEMENTOS
// ===========================

const mensagens = document.querySelector(".mensagens");

const input = document.querySelector("input");

const botao = document.querySelector("button");

// ===========================
// ENVIAR COM BOTÃO
// ===========================

botao.addEventListener("click", enviarMensagem);

// ===========================
// ENVIAR COM ENTER
// ===========================

input.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        enviarMensagem();

    }

});

// ===========================
// FUNÇÃO PRINCIPAL
// ===========================

async function enviarMensagem(){

    const texto = input.value.trim();

    if(texto === "") return;

    adicionarMensagem(texto,"usuario");

    input.value = "";

    botao.disabled = true;

    mostrarDigitando();

    try{

        const resposta = await fetch("http://127.0.0.1:5000/chat",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                mensagem:texto

            })

        });

        const dados = await resposta.json();

        removerDigitando();

        adicionarMensagem(dados.resposta,"morgana");

    }

    catch{

        removerDigitando();

        adicionarMensagem(

            "Erro ao conectar com a Morgana.",

            "morgana"

        );

    }

    botao.disabled = false;

    input.focus();

}

// ===========================
// ADICIONA MENSAGEM
// ===========================

function adicionarMensagem(texto,quem){

    const div = document.createElement("div");

    div.classList.add("mensagem");

    if(quem==="usuario"){

        div.classList.add("usuario-msg");

    }

    else{

        div.classList.add("morgana-msg");

    }

    const p = document.createElement("p");

    p.textContent = texto;

    div.appendChild(p);

    mensagens.appendChild(div);

    mensagens.scrollTop = mensagens.scrollHeight;

}

// ===========================
// DIGITANDO...
// ===========================

function mostrarDigitando(){

    const div = document.createElement("div");

    div.classList.add("mensagem");

    div.classList.add("morgana-msg");

    div.id = "digitando";

    div.innerHTML = "<p>Morgana está digitando...</p>";

    mensagens.appendChild(div);

    mensagens.scrollTop = mensagens.scrollHeight;

}

// ===========================
// REMOVE DIGITANDO
// ===========================

function removerDigitando(){

    const digitando = document.getElementById("digitando");

    if(digitando){

        digitando.remove();

    }

}