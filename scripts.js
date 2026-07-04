// =========================================================
//  SLIDER
// =========================================================
let slideIndex = 0;

function mudarSlide(direcao) {
    const slides = document.querySelectorAll(".slide-container");
    const barras = document.querySelectorAll(".barra");
    const numero = document.getElementById("numero-slide");

    slides[slideIndex].classList.remove("ativo");
    barras[slideIndex].classList.remove("ativa");

    slideIndex += direcao;

    if (slideIndex >= slides.length) slideIndex = 0;
    if (slideIndex < 0) slideIndex = slides.length - 1;

    slides[slideIndex].classList.add("ativo");
    barras[slideIndex].classList.add("ativa");

    numero.innerText = String(slideIndex + 1).padStart(2, "0");
}


// =========================================================
//  NAVEGAÇÃO ENTRE TELAS
// =========================================================
function mudarTela(idTela) {
    const telas = ["inicio", "celulares", "promocoes"];

    telas.forEach(id => {
        document.getElementById(id).className = "tela-oculta";
    });

    const telaAtiva = document.getElementById(idTela);
    telaAtiva.className = "tela-ativa";

    // Slider precisa ser flex
    if (idTela === "inicio") {
        telaAtiva.style.display = "flex";
    } else {
        document.getElementById("inicio").style.display = "none";
    }
}


// =========================================================
//  CHATBOT
// =========================================================
function toggleChat() {
    document.getElementById("janela-chat").classList.toggle("ativo");
}

function enviarMensagem() {
    const input = document.getElementById("input-msg");
    const chatBody = document.getElementById("chat-body");
    const texto = input.value.trim();

    if (!texto) return;

    // Mensagem usuário
    const msgUsuario = document.createElement("p");
    msgUsuario.className = "msg-user";
    msgUsuario.innerText = texto;
    chatBody.appendChild(msgUsuario);

    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    // Resposta automática
    setTimeout(() => {
        const resposta = document.createElement("p");
        resposta.className = "msg-robo";
        resposta.innerText = `Nosso atendimento responderá sua dúvida: "${texto}"`;
        chatBody.appendChild(resposta);
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1000);
}


// =========================================================
//  CARRINHO DE COMPRAS
// =========================================================
let carrinho = [];

// Adicionar item
function adicionarAoCarrinho(nome, preco, img) {
    carrinho.push({ nome, preco, img });
    atualizarContador();
    alert(`${nome} foi adicionado ao carrinho!`);
}

// Remover item
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarContador();
    renderizarCarrinho();
}

// Atualizar contador
function atualizarContador() {
    document.getElementById("contador-carrinho").innerText = carrinho.length;
}

// Abrir modal
function abrirCarrinho() {
    document.getElementById("modal-carrinho").style.display = "flex";
    renderizarCarrinho();
}

// Fechar modal
function fecharCarrinho() {
    document.getElementById("modal-carrinho").style.display = "none";
}


// =========================================================
//  RENDER DO CARRINHO
// =========================================================
function renderizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const totalSpan = document.getElementById("valor-total");

    lista.innerHTML = "";
    let total = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = "<p style='text-align:center;color:#888;'>Carrinho vazio</p>";
    } else {
        carrinho.forEach((item, index) => {
            total += item.preco;

            lista.innerHTML += `
                <div class="item-carrinho">
                    <img src="${item.img}" alt="${item.nome}">
                    <div>
                        <h4>${item.nome}</h4>
                        <p>R$ ${item.preco.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>
                    </div>
                    <button onclick="removerDoCarrinho(${index})">🗑️</button>
                </div>
            `;
        });
    }

    totalSpan.innerText =
        "R$ " + total.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}


// =========================================================
// 💳 FINALIZAR COMPRA
// =========================================================
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const pagamento = document.querySelector('input[name="pagamento"]:checked').value;

    alert(
        `Compra finalizada!\nPagamento: ${pagamento.toUpperCase()}\nObrigado pela compra!`
    );

    carrinho = [];
    atualizarContador();
    fecharCarrinho();
}