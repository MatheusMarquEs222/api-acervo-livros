const { Router } = require("express");
const { livros, gerarId } = require("../livros");

const router = Router();

router.get("/", (req, res) => {
  const { genero } = req.query;

  if (genero) {
    const filtrados = livros.filter(
      (l) => l.genero.toLowerCase() === genero.toLowerCase()
    );
    return res.json(filtrados);
  }

  res.json(livros);
});

router.get("/:id", (req, res) => {
  const livro = livros.find((l) => l.id === Number(req.params.id));

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado." });
  }

  res.json(livro);
});

router.post("/", (req, res) => {
  const { titulo, autor, ano, genero } = req.body;

  if (!titulo || !autor || !ano || !genero) {
    return res
      .status(400)
      .json({ mensagem: "Os campos titulo, autor, ano e genero são obrigatórios." });
  }

  const novoLivro = { id: gerarId(), titulo, autor, ano, genero };
  livros.push(novoLivro);

  res.status(201).json(novoLivro);
});

router.put("/:id", (req, res) => {
  const index = livros.findIndex((l) => l.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ mensagem: "Livro não encontrado." });
  }

  const { titulo, autor, ano, genero } = req.body;

  if (!titulo || !autor || !ano || !genero) {
    return res
      .status(400)
      .json({ mensagem: "Os campos titulo, autor, ano e genero são obrigatórios." });
  }

  livros[index] = { id: livros[index].id, titulo, autor, ano, genero };

  res.json(livros[index]);
});

router.patch("/:id", (req, res) => {
  const livro = livros.find((l) => l.id === Number(req.params.id));

  if (!livro) {
    return res.status(404).json({ mensagem: "Livro não encontrado." });
  }

  const { titulo, genero } = req.body;

  if (!titulo && !genero) {
    return res
      .status(400)
      .json({ mensagem: "Informe ao menos o campo titulo ou genero para atualizar." });
  }

  if (titulo) livro.titulo = titulo;
  if (genero) livro.genero = genero;

  res.json(livro);
});

router.delete("/:id", (req, res) => {
  const index = livros.findIndex((l) => l.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ mensagem: "Livro não encontrado." });
  }

  livros.splice(index, 1);

  res.status(204).send();
});

module.exports = router;
