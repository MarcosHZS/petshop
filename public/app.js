const form = document.querySelector('#form');
const lista = document.querySelector('#lista');
const mensagem = document.querySelector('#mensagem');
const cancelar = document.querySelector('#cancelar');
let idEmEdicao = null;
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

async function requisitar(url, metodo = 'GET', dados) {
  const resposta = await fetch(url, {
    method: metodo,
    headers: dados ? { 'Content-Type': 'application/json' } : {},
    body: dados ? JSON.stringify(dados) : undefined
  });
  if (resposta.status === 204) return null;
  const corpo = await resposta.json();
  if (!resposta.ok) throw new Error(corpo.erro || 'Não foi possível concluir a operação');
  return corpo;
}

function reiniciarFormulario() {
  idEmEdicao = null;
  form.reset();
  document.querySelector('#titulo-form').textContent = 'Cadastrar serviço';
  document.querySelector('#salvar').textContent = 'Salvar serviço';
  cancelar.hidden = true;
}

function editar(item) {
  idEmEdicao = item.id;
  for (const campo of ['nome', 'preco', 'portePet', 'duracaoMinutos']) form.elements[campo].value = item[campo];
  document.querySelector('#titulo-form').textContent = 'Editar serviço';
  document.querySelector('#salvar').textContent = 'Salvar alterações';
  cancelar.hidden = false;
  form.elements.nome.focus();
}

async function carregar() {
  const itens = await requisitar('/servicos');
  lista.replaceChildren();
  if (!itens.length) lista.textContent = 'Nenhum serviço cadastrado.';
  for (const item of itens) {
    const card = document.createElement('article');
    const titulo = document.createElement('h3');
    titulo.textContent = item.nome;
    const detalhes = document.createElement('p');
    detalhes.textContent = `${moeda.format(item.preco)} · Porte ${item.portePet} · ${item.duracaoMinutos} min`;
    const acoes = document.createElement('div');
    acoes.className = 'acoes';
    const botaoEditar = document.createElement('button');
    botaoEditar.className = 'secundario';
    botaoEditar.textContent = 'Editar';
    botaoEditar.onclick = () => editar(item);
    const excluir = document.createElement('button');
    excluir.className = 'excluir';
    excluir.textContent = 'Excluir';
    excluir.onclick = async () => {
      if (!confirm(`Excluir ${item.nome}?`)) return;
      try {
        await requisitar('/servicos/' + item.id, 'DELETE');
        if (idEmEdicao === item.id) reiniciarFormulario();
        mensagem.textContent = 'Serviço excluído.';
        await carregar();
      } catch (erro) { mensagem.textContent = erro.message; }
    };
    acoes.append(botaoEditar, excluir);
    card.append(titulo, detalhes, acoes);
    lista.append(card);
  }
}

form.addEventListener('submit', async evento => {
  evento.preventDefault();
  const dados = {
    nome: form.elements.nome.value,
    preco: Number(form.elements.preco.value),
    portePet: form.elements.portePet.value,
    duracaoMinutos: Number(form.elements.duracaoMinutos.value)
  };
  try {
    await requisitar(idEmEdicao === null ? '/servicos' : '/servicos/' + idEmEdicao, idEmEdicao === null ? 'POST' : 'PUT', dados);
    mensagem.textContent = 'Serviço salvo.';
    reiniciarFormulario();
    await carregar();
  } catch (erro) { mensagem.textContent = erro.message; }
});
cancelar.onclick = reiniciarFormulario;
carregar().catch(erro => { mensagem.textContent = erro.message; });
