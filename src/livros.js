const livros = [
  { id: 1, titulo: "O Senhor dos Anéis", autor: "J.R.R. Tolkien", ano: 1954, genero: "Fantasia" },
  { id: 2, titulo: "1984", autor: "George Orwell", ano: 1949, genero: "Ficção Científica" },
  { id: 3, titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, genero: "Romance" },
];

let proximoId = 4;

function gerarId() {
  return proximoId++;
}

module.exports = { livros, gerarId };
