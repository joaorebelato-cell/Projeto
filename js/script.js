// Vai validar se o formulário tá correto, essa bomba.
function validarFormulario() {

  const nome = document.getElementById('nome').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const feedback = document.getElementById('feedback');

  if (!nome || !mensagem) {
    feedback.className = 'alert alert-danger mt-3';
    feedback.textContent = 'Por favor, preencha todos os campos.';
    feedback.style.display = 'block';
    return;
  }

  if (nome.length < 3) {
    feedback.className = 'alert alert-danger mt-3';
    feedback.textContent = 'O nome deve ter pelo menos 3 caracteres.';
    feedback.style.display = 'block';
    return;
  }

  if (mensagem.length < 10) {
    feedback.className = 'alert alert-danger mt-3';
    feedback.textContent = 'A mensagem deve ter pelo menos 10 caracteres.';
    feedback.style.display = 'block';
    return;
  }

  feedback.className = 'alert alert-success mt-3';
  feedback.textContent = `Mensagem enviada com sucesso, ${nome}!`;
  feedback.style.display = 'block';

  document.getElementById('formContato').reset();
}
