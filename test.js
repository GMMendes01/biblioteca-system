const Biblioteca = require('./classes/Biblioteca');

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║          TESTE DO SISTEMA DE BIBLIOTECA                     ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

const biblioteca = new Biblioteca();

// Test 1: Cadastrar livros
console.log('📖 Cadastrando livros...');
const livro1 = biblioteca.cadastrarLivro('Dom Quixote', 'Miguel de Cervantes', '978-85-359-0277-7', 1605);
const livro2 = biblioteca.cadastrarLivro('1984', 'George Orwell', '978-85-359-0277-8', 1949);
console.log(`  ✓ Cadastrado: ${livro1.titulo} (ID: ${livro1.id})`);
console.log(`  ✓ Cadastrado: ${livro2.titulo} (ID: ${livro2.id})\n`);

// Test 2: Cadastrar usuários
console.log('👤 Cadastrando usuários...');
const usuario1 = biblioteca.cadastrarUsuario('João Silva', 'joao@email.com');
const usuario2 = biblioteca.cadastrarUsuario('Maria Souza', 'maria@email.com', 'admin');
console.log(`  ✓ Cadastrado: ${usuario1.nome} (ID: ${usuario1.id})`);
console.log(`  ✓ Cadastrado: ${usuario2.nome} (ID: ${usuario2.id})\n`);

// Test 3: Realizar empréstimos
console.log('📚 Realizando empréstimos...');
let result = biblioteca.emprestarLivro(1, 1);
console.log(`  ${result.sucesso ? '✓' : '✗'} ${result.mensagem} (Livro 1 → Usuário 1)`);

result = biblioteca.emprestarLivro(2, 2);
console.log(`  ${result.sucesso ? '✓' : '✗'} ${result.mensagem} (Livro 2 → Usuário 2)`);

// Test 4: Tentar emprestar livro já emprestado (deve falhar)
console.log('\n🚫 Testando empréstimo duplicado (deve falhar)...');
result = biblioteca.emprestarLivro(1, 1);
console.log(`  ${result.sucesso ? '✓' : '✗'} ${result.mensagem}`);

// Test 5: Relatório de livros emprestados
console.log('\n📚 Relatório de livros emprestados:');
const emprestados = biblioteca.relatorioLivrosEmprestados();
emprestados.forEach(l => {
  const u = biblioteca.buscarUsuarioPorId(l.usuarioEmprestado);
  console.log(`  - ${l.titulo} → ${u.nome}`);
});

// Test 6: Status geral dos livros
console.log('\n📊 STATUS GERAL DOS LIVROS');
console.log('════════════════════════════════════════════════════════════');
biblioteca.listarLivros().forEach(l => {
  const status = l.disponivel ? 'Disponível' : 'Emprestado';
  console.log(`  [${l.disponivel ? '✓' : '✗'}] ${l.id}. ${l.titulo} - ${l.autor} | ${status}`);
});
console.log('════════════════════════════════════════════════════════════');

console.log('\n✅ Teste concluído com sucesso!');