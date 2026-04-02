// ========================================
// Aula 07 — Async/Await e JSON
// ========================================
// Implemente cada função abaixo.
// Rode os testes com: npx vitest run exercicios/aula07
// Não mexa no arquivo index.test.js.

// Exercício 1 — objetoParaJSON
//
// Recebe um objeto JavaScript e retorna sua representação em texto JSON.
// Exemplo: objetoParaJSON({ nome: 'Maria' }) → '{"nome":"Maria"}'
export function objetoParaJSON(objeto) {
  // escreva seu código aqui
}

// Exercício 2 — jsonParaObjeto
//
// Recebe um texto em formato JSON e retorna o objeto JavaScript correspondente.
// Exemplo: jsonParaObjeto('{"nome":"Maria"}') → { nome: 'Maria' }
export function jsonParaObjeto(texto) {
  // escreva seu código aqui
}

// Exercício 3 — clonarObjeto
//
// Recebe um objeto e retorna uma cópia independente dele.
// Alterações na cópia NÃO devem afetar o original.
// Dica: use JSON.stringify seguido de JSON.parse.
// Exemplo:
//   const original = { nome: 'Maria' }
//   const copia = clonarObjeto(original)
//   copia.nome = 'João'
//   original.nome ainda é 'Maria'
export function clonarObjeto(objeto) {
  // escreva seu código aqui
}

// ──────────────────────────────────────────────────
// Função auxiliar — simula uma consulta ao banco que demora 100ms
// NÃO MEXA nesta função — ela já está pronta
// ──────────────────────────────────────────────────
function simularConsulta(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, nome: `Aluno ${id}`, cidade: 'Salinas' })
    }, 100)
  })
}

// Exercício 4 — buscarDados
//
// Função ASSÍNCRONA que recebe um id (number) e retorna o resultado
// de simularConsulta(id).
// Use async/await.
// Exemplo: await buscarDados(1) → { id: 1, nome: 'Aluno 1', cidade: 'Salinas' }
export async function buscarDados(id) {
  // escreva seu código aqui
}

// Exercício 5 — dividirSeguro
//
// Função ASSÍNCRONA que recebe dois números (a, b).
// Se b for 0, deve lançar um erro: throw new Error('Divisão por zero')
// Caso contrário, retorna a / b.
// Quem chama esta função deve usar try/catch para capturar o erro.
// Exemplo: await dividirSeguro(10, 2) → 5
//          await dividirSeguro(10, 0) → lança Error('Divisão por zero')
export async function dividirSeguro(a, b) {
  // escreva seu código aqui
}
