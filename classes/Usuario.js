class Usuario {
  constructor(id, nome, email, tipo = 'cliente') {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.tipo = tipo;
    this.livrosEmprestados = [];
  }

  adicionarEmprestimo(livroId) {
    this.livrosEmprestados.push(livroId);
  }

  removerEmprestimo(livroId) {
    this.livrosEmprestados = this.livrosEmprestados.filter(id => id !== livroId);
  }

  quantidadeEmprestimos() {
    return this.livrosEmprestados.length;
  }

  toString() {
    return `${this.id}. ${this.nome} (${this.email}) - ${this.tipo} - ${this.livrosEmprestados.length} livros emprestados`;
  }
}

module.exports = Usuario;