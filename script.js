const candidatos = {
  prefeito: {
    '90': {nome:'Herbert', votos:0},
    '95': {nome:'Ribeiro', votos:0}
  },
  vereador: {
    '90000': {nome:'Barone', votos:0},
    '90999': {nome:'Bidu', votos:0},
    '95000': {nome:'Monteiro', votos:0},
    '95999': {nome:'João Fera', votos:0}
  }
};

let brancoPrefeito = 0, brancoVereador = 0, nuloPrefeito = 0, nuloVereador = 0;

let etapa = 'prefeito';
let digitando = '';
let votacaoAtiva = false;

const displayNumero = document.getElementById('displayNumero');
const infoCargo = document.getElementById('infoCargo');
const infoCandidato = document.getElementById('infoCandidato');
const btnConfirma = document.getElementById('btnConfirma');
const btnIniciar = document.getElementById('btnIniciar');
const btnEncerrar = document.getElementById('btnEncerrar');
const senhaInput = document.getElementById('senha');
const teclado = document.getElementById('teclado');
const btnBranco = document.getElementById('btnBranco');
const btnCorrige = document.getElementById('btnCorrige');
const btnNulo = document.getElementById('btnNulo');
const resumo = document.getElementById('resumo');
const modalResultados = document.getElementById('modalResultados');
const resultadoTable = document.getElementById('resultadoTable');
const fecharModal = document.getElementById('fecharModal');

teclado.addEventListener('click', (ev)=>{
  const k = ev.target.getAttribute('data-key');
  if(!votacaoAtiva || !k) return;
  const maxLen = etapa === 'prefeito' ? 2 : 5;
  if(digitando.length < maxLen){
    digitando += k;
    updateDisplay();
  }
});

btnCorrige.addEventListener('click', ()=>{ if(!votacaoAtiva) return; digitando=''; updateDisplay(); });
btnBranco.addEventListener('click', ()=>{ if(!votacaoAtiva) return; digitando='BRANCO'; updateDisplay(); });
btnNulo.addEventListener('click', ()=>{ if(!votacaoAtiva) return; digitando='NULO'; updateDisplay(); });

btnConfirma.addEventListener('click', ()=>{ if(!votacaoAtiva) return; confirmarVoto(); });

btnIniciar.addEventListener('click', ()=>{
  const senha = senhaInput.value.trim();
  if(senha !== '2411'){
    alert('Senha incorreta.');
    return;
  }
  votacaoAtiva = true;
  etapa = 'prefeito';
  digitando='';
  updateDisplay();
  btnEncerrar.disabled = false;
  btnIniciar.disabled = true;
  senhaInput.disabled = true;
  resumo.textContent = 'Votação iniciada.';
});

btnEncerrar.addEventListener('click', ()=>{
  if(!votacaoAtiva) return;
  if(!confirm('Deseja encerrar a votação?')) return;
  votacaoAtiva = false;
  btnEncerrar.disabled = true;
  btnIniciar.disabled = false;
  senhaInput.disabled = false;
  gerarResultados();
});

function updateDisplay(){
  displayNumero.textContent = digitando || '---';
  infoCargo.textContent = etapa === 'prefeito' ? 'Prefeito' : 'Vereador';

  if(digitando === '' ){
    infoCandidato.textContent = 'Aguardando voto...';
    return;
  }
  if(digitando === 'BRANCO'){
    infoCandidato.textContent = 'Voto em branco';
    return;
  }
  if(digitando === 'NULO'){
    infoCandidato.textContent = 'Voto nulo';
    return;
  }

  const lista = etapa === 'prefeito' ? candidatos.prefeito : candidatos.vereador;
  if(lista[digitando]){
    infoCandidato.textContent = lista[digitando].nome + ' — Número: ' + digitando;
  } else {
    infoCandidato.textContent = 'Número não cadastrado (será nulo)';
  }
}

function confirmarVoto(){
  if(etapa === 'prefeito'){
    if(digitando === 'BRANCO'){ brancoPrefeito++; }
    else if(digitando === 'NULO' || !candidatos.prefeito[digitando]){ nuloPrefeito++; }
    else{ candidatos.prefeito[digitando].votos++; }

    etapa = 'vereador';
    digitando='';
    updateDisplay();
    resumo.textContent = 'Agora vote para vereador.';
    return;
  }

  if(etapa === 'vereador'){
    if(digitando === 'BRANCO'){ brancoVereador++; }
    else if(digitando === 'NULO' || !candidatos.vereador[digitando]){ nuloVereador++; }
    else{ candidatos.vereador[digitando].votos++; }

    etapa = 'prefeito';
    digitando='';
    updateDisplay();
    resumo.textContent = 'Voto registrado. Próximo eleitor.';
    return;
  }
}

function gerarResultados(){
  const p = candidatos.prefeito;
  const v = candidatos.vereador;
  const rows = [];

  rows.push('<h4>Prefeito</h4>');
  rows.push('<table>');
  rows.push('<tr><th>Candidato</th><th>Votos</th></tr>');
  for(const num in p){ rows.push(`<tr><td>${p[num].nome} (${num})</td><td>${p[num].votos}</td></tr>`); }
  rows.push(`<tr><td><strong>Brancos</strong></td><td>${brancoPrefeito}</td></tr>`);
  rows.push(`<tr><td><strong>Nulos</strong></td><td>${nuloPrefeito}</td></tr>`);
  rows.push('</table>');

  rows.push('<h4>Vereador</h4>');
  rows.push('<table>');
  rows.push('<tr><th>Candidato</th><th>Votos</th></tr>');
  for(const num in v){ rows.push(`<tr><td>${v[num].nome} (${num})</td><td>${v[num].votos}</td></tr>`); }
  rows.push(`<tr><td><strong>Brancos</strong></td><td>${brancoVereador}</td></tr>`);
  rows.push(`<tr><td><strong>Nulos</strong></td><td>${nuloVereador}</td></tr>`);
  rows.push('</table>');

  resultadoTable.innerHTML = rows.join('\n');
  modalResultados.style.display = 'flex';
}

fecharModal.addEventListener('click', ()=>{
  modalResultados.style.display='none';
  resumo.textContent = 'Votação encerrada.';
});

updateDisplay();
