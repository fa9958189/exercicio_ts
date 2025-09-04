function multiplicar(a, b) {
  return a * b;
}

function saudacao(nome) {
  return "Olá " + nome;
}

// deixa global pra usar no HTML
window.multiplicar = multiplicar;
window.saudacao = saudacao;
