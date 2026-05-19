const Livro = require('./Livro');
const Usuario = require('./Usuario');

class Biblioteca {
  constructor() {
    this.livros = [];
    this.usuarios = [];
    this.proximoIdLivro = 1;
    this.proximoIdUsuario = 1;
  }

  cadastrarLivro(titulo, autor, isbn, anoPublicacao) {
    const livro = new Livro(this.proximoIdLivro++, titulo, autor, isbn, anoPublicacao);
    this.livros.push(livro);
    return livro;
  }

  buscarLivroPorId(id) {
    return this.livros.find(l => l.id === id);
  }

  listarLivros() {
    return this.livros;
  }

  cadastrarUsuario(nome, email, tipo = 'cliente') {
    const usuario = new Usuario(this.proximoIdUsuario++, nome, email, tipo);
    this.usuarios.push(usuario);
    return usuario;
  }

  buscarUsuarioPorId(id) {
    return this.usuarios.find(u => u.id === id);
  }

  listarUsuarios() {
    return this.usuarios;
  }

  emprestarLivro(livroId, usuarioId) {
    const livro = this.buscarLivroPorId(livroId);
    const usuario = this.buscarUsuarioPorId(usuarioId);

    if (!livro) return { sucesso: false, mensagem: 'Livro não encontrado' };
    if (!usuario) return { sucesso: false, mensagem: 'Usuário não encontrado' };

    const resultado = livro.emprestar(usuario);
    if (resultado.sucesso) {
      usuario.adicionarEmprestimo(livroId);
    }
    return resultado;
  }

  devolverLivro(livroId) {
    const livro = this.buscarLivroPorId(livroId);
    if (!livro) return { sucesso: false, mensagem: 'Livro não encontrado' };

    const resultado = livro.devolver();
    if (resultado.sucesso) {
      const usuario = this.usuarios.find(u => u.livrosEmprestados.includes(livroId));
      if (usuario) usuario.removerEmprestimo(livroId);
    }
    return resultado;
  }

  relatorioLivrosEmprestados() {
    return this.livros.filter(l => !l.disponivel);
  }

  relatorioLivrosDisponiveis() {
    return this.livros.filter(l => l.disponivel);
  }
}

module.exports = Biblioteca;