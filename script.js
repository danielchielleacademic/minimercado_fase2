// Seleção dos elementos do formulário
const entregaRadio = document.getElementById('entrega');
const retiradaRadio = document.getElementById('retirada');
const enderecoGroup = document.getElementById('enderecoGroup');
const enderecoInput = document.getElementById('endereco');
const cadastroForm = document.getElementById('cadastroForm');

// Mostrar ou esconder campo de endereço conforme a opção
entregaRadio.addEventListener('change', () => {
  enderecoGroup.classList.remove('d-none');
  enderecoInput.setAttribute('required', true);
});

retiradaRadio.addEventListener('change', () => {
  enderecoGroup.classList.add('d-none');
  enderecoInput.removeAttribute('required');
});

// Função para validar horário de funcionamento
function validarHorario(data, hora) {
  const diaSemana = new Date(data).getDay(); // 0 = Domingo, 1 = Segunda ... 6 = Sábado
  const [h, m] = hora.split(':').map(Number);

  if (diaSemana >= 1 && diaSemana <= 5) { // Segunda a sexta
    return h >= 8 && h < 19;
  } else if (diaSemana === 6) { // Sábado
    return h >= 8 && h < 18;
  } else if (diaSemana === 0) { // Domingo
    return h >= 8 && h < 12;
  }
  return false;
}

// Evento de envio do formulário
cadastroForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Obter valores
  const nome = document.getElementById('nome').value.trim();
  const cpf = document.getElementById('cpf').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const data = document.getElementById('data').value;
  const hora = document.getElementById('hora').value;
  const atendimento = document.querySelector('input[name="atendimento"]:checked')?.value;
  const endereco = enderecoInput.value.trim();

  // Validação de campos obrigatórios
  if (!nome || !cpf || !email || !telefone || !data || !hora || !atendimento || (atendimento === 'Entrega' && !endereco)) {
    alert('Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  // Validação do horário
  if (!validarHorario(data, hora)) {
    alert('Horário fora do funcionamento do minimercado. Por favor, escolha outro horário.');
    return;
  }

  // Sucesso
  alert(`Cadastro realizado com sucesso!\nForma: ${atendimento}${atendimento === 'Entrega' ? `\nEndereço: ${endereco}` : ''}\nData/Horário: ${data} às ${hora}`);

  // Resetar formulário
  this.reset();
  enderecoGroup.classList.add('d-none');
});
