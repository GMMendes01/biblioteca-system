const readline = require('readline');
const Biblioteca = require('./classes/Biblioteca');

const biblioteca = new Biblioteca();
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function limparTela() {
  console.clear();
}

function mostrarCabecalho() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║        SISTEMA DE GERENCIAMENTO DE BIBLIOTECA              ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log();
}

function mostrarMenu() {
  console.log('┌────────────────────────────────────────────────────────────┐');
  console.log('│                        MENU PRINCIPAL                      │');
  console.log('├────────────────────────────────────────────────────────────┤');
  console.log('│  1.  Cadastrar Livro                                     │');
  console.log('│  2.  Cadastrar Usuario                                    │');
  console.log('│  3.  Realizar Emprestimo                                  │');
  console.log('│  4.  Realizar Devolucao                                   │');
  console.log('│  5.  Listar Livros                                        │');
  console.log('│  6.  Listar Usuarios                                      │');
  console.log('│  7.  Relatorio de Livros Emprestados                     │');
  console.log('│  8.  Relatorio de Livros Disponiveis                     │');
  console.log('│  9.  Status Geral dos Livros                             │');
  console.log('│  0.  Sair                                                 │');
  console.log('└────────────────────────────────────────────────────────────┘');
}

function perguntar(mensagem) {
  return new Promise(resolve => rl.question(mensagem, resolve));
}

async function cadastrarLivro() {
  limparTela();
  mostrarCabecalho();
  console.log('=== CADASTRAR LIVRO ===\n');

  const titulo = await perguntar('Titulo: ');
  const autor = await perguntar('Autor: ');
  const isbn = await perguntar('ISBN: ');
  const anoPublicacao = await perguntar('Ano de Publicacao: ');

  biblioteca.cadastrarLivro(titulo, autor, isbn, parseInt(anoPublicacao));
  console.log('\n[OK] Livro cadastrado com sucesso!');
  await perguntar('\nPressione ENTER para continuar...');
}

async function cadastrarUsuario() {
  limparTela();
  mostrarCabecalho();
  console.log('=== CADASTRAR USUARIO ===\n');

  const nome = await perguntar('Nome: ');
  const email = await perguntar('Email: ');
  const tipo = await perguntar('Tipo (cliente/admin) [cliente]: ') || 'cliente';

  biblioteca.cadastrarUsuario(nome, email, tipo);
  console.log('\n[OK] Usuario cadastrado com sucesso!');
  await perguntar('\nPressione ENTER para continuar...');
}

async function realizarEmprestimo() {
  limparTela();
  mostrarCabecalho();
  console.log('=== REALIZAR EMPRESTIMO ===\n');

  console.log('Livros Disponiveis:');
  const disponiveis = biblioteca.relatorioLivrosDisponiveis();
  if (disponiveis.length === 0) {
    console.log('  Nenhum livro disponivel!');
    await perguntar('\nPressione ENTER para continuar...');
    return;
  }

  disponiveis.forEach(l => console.log(`  ${l.id}. ${l.titulo} - ${l.autor}`));

  console.log('\nUsuarios Cadastrados:');
  biblioteca.listarUsuarios().forEach(u => console.log(`  ${u.id}. ${u.nome}`));

  const livroId = parseInt(await perguntar('\nID do Livro: '));
  const usuarioId = parseInt(await perguntar('ID do Usuario: '));

  const resultado = biblioteca.emprestarLivro(livroId, usuarioId);
  console.log(`\n[${resultado.sucesso ? 'OK' : 'ERRO'}] ${resultado.mensagem}`);
  await perguntar('\nPressione ENTER para continuar...');
}

async function realizarDevolucao() {
  limparTela();
  mostrarCabecalho();
  console.log('=== REALIZAR DEVOLUCAO ===\n');

  console.log('Livros Emprestados:');
  const emprestados = biblioteca.relatorioLivrosEmprestados();
  if (emprestados.length === 0) {
    console.log('  Nenhum livro emprestado!');
    await perguntar('\nPressione ENTER para continuar...');
    return;
  }

  emprestados.forEach(l => console.log(`  ${l.id}. ${l.titulo} - ${l.autor}`));

  const livroId = parseInt(await perguntar('\nID do Livro a devolver: '));
  const resultado = biblioteca.devolverLivro(livroId);
  console.log(`\n[${resultado.sucesso ? 'OK' : 'ERRO'}] ${resultado.mensagem}`);
  await perguntar('\nPressione ENTER para continuar...');
}

function listarLivros() {
  limparTela();
  mostrarCabecalho();
  console.log('=== LISTA DE LIVROS ===\n');

  if (biblioteca.listarLivros().length === 0) {
    console.log('  Nenhum livro cadastrado!');
  } else {
    biblioteca.listarLivros().forEach(l => console.log(`  ${l.toString()}`));
  }
}

function listarUsuarios() {
  limparTela();
  mostrarCabecalho();
  console.log('=== LISTA DE USUARIOS ===\n');

  if (biblioteca.listarUsuarios().length === 0) {
    console.log('  Nenhum usuario cadastrado!');
  } else {
    biblioteca.listarUsuarios().forEach(u => console.log(`  ${u.toString()}`));
  }
}

function relatorioEmprestados() {
  limparTela();
  mostrarCabecalho();
  console.log('=== RELATORIO - LIVROS EMPRESTADOS ===\n');

  const emprestados = biblioteca.relatorioLivrosEmprestados();
  if (emprestados.length === 0) {
    console.log('  Nenhum livro emprestado no momento!');
  } else {
    emprestados.forEach(l => {
      const usuario = biblioteca.buscarUsuarioPorId(l.usuarioEmprestado);
      console.log(`  ${l.titulo} - ${l.autor}`);
      console.log(`    Emprestado para: ${usuario?.nome || 'Unknown'}`);
      console.log(`    Data: ${l.dataEmprestimo?.toLocaleDateString('pt-BR') || 'N/A'}`);
      console.log();
    });
  }
}

function statusGeral() {
  limparTela();
  mostrarCabecalho();
  console.log('=== STATUS GERAL DOS LIVROS ===\n');

  console.log('Resumo:');
  console.log(`  Total de Livros: ${biblioteca.listarLivros().length}`);
  console.log(`  Livros Disponiveis: ${biblioteca.relatorioLivrosDisponiveis().length}`);
  console.log(`  Livros Emprestados: ${biblioteca.relatorioLivrosEmprestados().length}`);
  console.log();

  console.log('Todos os Livros:');
  biblioteca.listarLivros().forEach(l => {
    const statusIcon = l.disponivel ? '[DISP]' : '[EMPRESTADO]';
    console.log(`  ${statusIcon} ${l.toString()}`);
  });
}

async function main() {
  let opcao;
  do {
    limparTela();
    mostrarCabecalho();
    mostrarMenu();
    opcao = await perguntar('Escolha uma opcao: ');

    switch(opcao) {
      case '1': await cadastrarLivro(); break;
      case '2': await cadastrarUsuario(); break;
      case '3': await realizarEmprestimo(); break;
      case '4': await realizarDevolucao(); break;
      case '5': listarLivros(); await perguntar('\nPressione ENTER para continuar...'); break;
      case '6': listarUsuarios(); await perguntar('\nPressione ENTER para continuar...'); break;
      case '7': relatorioEmprestados(); await perguntar('\nPressione ENTER para continuar...'); break;
      case '8': limparTela(); mostrarCabecalho(); console.log('=== LIVROS DISPONIVEIS ===\n'); biblioteca.relatorioLivrosDisponiveis().forEach(l => console.log(`  ${l.toString()}`)); await perguntar('\nPressione ENTER para continuar...'); break;
      case '9': statusGeral(); await perguntar('\nPressione ENTER para continuar...'); break;
      case '0':
        limparTela();
        console.log('\n[SAIR] Sistema encerrado. Ate logo!\n');
        rl.close();
        return;
      default:
        console.log('\n[ERRO] Opcao invalida! Pressione ENTER...');
        await perguntar('');
    }
  } while (opcao !== '0');
}

main();