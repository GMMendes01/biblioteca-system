# Sistema de Gerenciamento de Biblioteca

Sistema de gerenciamento de biblioteca desenvolvido em Node.js com interface de console.

## Funcionalidades

- Cadastrar livros
- Cadastrar usuários
- Realizar empréstimos (com verificação de disponibilidade)
- Realizar devoluções
- Relatório de livros emprestados
- Status geral dos livros

## Como executar

```bash
node index.js
```

## Estrutura do Projeto

```
biblioteca-system/
├── classes/
│   ├── Biblioteca.js  - Classe principal com lógica de negócios
│   ├── Livro.js       - Modelo de Livro
│   └── Usuario.js     - Modelo de Usuário
├── index.js           - Interface de console
└── test.js            - Testes automatizados
```

## Classes Implementadas

### Livro
- Atributos: id, titulo, autor, isbn, anoPublicacao, disponivel, usuarioEmprestado, dataEmprestimo
- Métodos: emprestar(), devolver(), getStatus(), toString()

### Usuario
- Atributos: id, nome, email, tipo, livrosEmprestados
- Métodos: adicionarEmprestimo(), removerEmprestimo(), quantidadeEmprestimos(), toString()

### Biblioteca
- Atributos: livros, usuarios
- Métodos: cadastrarLivro(), cadastrarUsuario(), emprestarLivro(), devolverLivro(), relatorioLivrosEmprestados(), listarLivros(), listarUsuarios()

## Como usar

1. Execute `node index.js`
2. Use o menu para navegar pelas opções
3. Cadastre livros e usuários
4. Realize empréstimos e devoluções
5. Visualize relatórios e status