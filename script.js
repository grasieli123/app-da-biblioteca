const livros = [
  { id: 1, titulo: "Dom Casmurro", status: "Emprestado", retornoPrevisto: "10/09" },
  { id: 2, titulo: "O Hobbit", status: "Emprestado", retornoPrevisto: "05/09" },
  { id: 3, titulo: "1984", status: "Emprestado", retornoPrevisto: "12/09" }
];

function carregarLivros() {
  const conteiner = document.getElementById("livros-emprestados");
  conteiner.innerHTML = "";

  livros.forEach(livro => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <strong>${livro.titulo}</strong><br>
        <small>Retorno previsto: ${livro.retornoPrevisto}</small>
      </div>
      <button onclick="adicionarAosDesejos('${livro.titulo}')">Favoritar ⭐</button>
    `;
    conteiner.appendChild(card);
  });
}

function adicionarAosDesejos(titulo) {
  let desejos = JSON.parse(localStorage.getItem("desejos")) || [];
  
  if (!desejos.includes(titulo)) {
    desejos.push(titulo);
    localStorage.setItem("desejos", JSON.stringify(desejos));
    atualizarListaDesejos();
    alert(`"${titulo}" foi adicionado à sua lista! Você receberá um aviso quando retornar.`);
  } else {
    alert("Este livro já está na sua lista de desejos!");
  }
}

function atualizarListaDesejos() {
  const lista = document.getElementById("lista-desejos");
  lista.innerHTML = "";
  
  let desejos = JSON.parse(localStorage.getItem("desejos")) || [];

  if (desejos.length === 0) {
    lista.innerHTML = "<li>Nenhum livro favoritado ainda.</li>";
    return;
  }

  desejos.forEach(titulo => {
    const li = document.createElement("li");
    li.textContent = `📖 ${titulo} (Aguardando devolução)`;
    lista.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  carregarLivros();
  atualizarListaDesejos();
});
