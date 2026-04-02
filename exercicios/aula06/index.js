// ========================================
// Aula 06 — Funções e Arrays
// ========================================
// Implemente cada função abaixo.
// Rode os testes com: npx vitest run exercicios/aula06
// Não mexa no arquivo index.test.js.

// Exercício 1 — criarSaudacao
//
// Recebe um nome (string) e retorna a saudação "Olá, {nome}!".
// Exemplo: criarSaudacao('Maria') → 'Olá, Maria!'
export function criarSaudacao(nome) {
  // escreva seu código aqui
}

// Exercício 2 — filtrarAprovados
//
// Recebe um array de objetos com { nome, nota } e retorna
// apenas os que têm nota >= 60.
// Exemplo: filtrarAprovados([{ nome: 'Ana', nota: 85 }, { nome: 'Leo', nota: 30 }])
//          → [{ nome: 'Ana', nota: 85 }]
export function filtrarAprovados(alunos) {
  // escreva seu código aqui
}

// Exercício 3 — extrairNomes
//
// Recebe um array de objetos com { nome, nota } e retorna
// um array contendo apenas os nomes (strings).
// Exemplo: extrairNomes([{ nome: 'Ana', nota: 85 }, { nome: 'Leo', nota: 30 }])
//          → ['Ana', 'Leo']
export function extrairNomes(alunos) {
  // escreva seu código aqui
}

// Exercício 4 — buscarAluno
//
// Recebe um array de objetos com { nome, nota } e um nome (string).
// Retorna o primeiro objeto cujo nome seja igual ao nome buscado.
// Se não encontrar, retorna undefined.
// Exemplo: buscarAluno([{ nome: 'Ana', nota: 85 }], 'Ana') → { nome: 'Ana', nota: 85 }
//          buscarAluno([{ nome: 'Ana', nota: 85 }], 'Pedro') → undefined
export function buscarAluno(alunos, nome) {
  // escreva seu código aqui
}

// Exercício 5 — calcularMedia
//
// Recebe um array de números (notas) e retorna a média aritmética.
// Se o array estiver vazio, retorna 0.
// Exemplo: calcularMedia([80, 60, 90]) → 76.666...
//          calcularMedia([]) → 0
export function calcularMedia(notas) {
  // escreva seu código aqui
}
