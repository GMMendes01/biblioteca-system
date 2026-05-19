class Livro {
  constructor(id, titulo, autor, isbn, anoPublicacao) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.isbn = isbn;
    this.anoPublicacao = anoPublicacao;
    this.disponivel = true;
    this.usuarioEmprestado = null;
    this.dataEmprestimo = null;
  }

  emprestar(usuario) {
    if (!this.disponivel) {
      return { sucesso: false, mensagem: 'Livro já está emprestado' };
    }
    this.disponivel = false;
    this.usuarioEmprestado = usuario.id;
    this.dataEmprestimo = new Date();
    return { sucesso: true, mensagem: 'Livro emprestado com sucesso' };
  }

  devolver() {
    if (this.disponivel) {
      return { sucesso: false, mensagem: 'Livro já está disponível' };
    }
    this.disponivel = true;
    this.usuarioEmprestado = null;
    this.dataEmprestimo = null;
    return { sucesso: true, mensagem: 'Livro devolvido com sucesso' };
  }

  getStatus() {
    return this.disponivel ? 'Disponível' : 'Emprestado';
  }

  toString() {
    return `${this.id}. ${this.titulo} - ${this.autor} (${this.anoPublicacao}) | ${this.getStatus()}`;
  }
}

module.exports = Livro;