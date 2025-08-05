// script.js
// Funções e lógica de interação do aplicativo de avaliação de bruxismo.

document.addEventListener('DOMContentLoaded', () => {
  // Elementos do DOM
  const sonoRadios = document.getElementsByName('sonoBruxismo');
  const freqSonoGroup = document.getElementById('freqSonoGroup');
  const outrosMedCheckbox = document.getElementById('outrosMed');
  const outrosMedTexto = document.getElementById('outrosMedTexto');
  const cafeinaRadios = document.getElementsByName('cafeina');
  const qntCafeinaGroup = document.getElementById('qntCafeinaGroup');
  const placaOclusalRadios = document.getElementsByName('placaOclusal');
  const placaDetalhes = document.getElementById('placaDetalhes');
  const btnCalcular = document.getElementById('btnCalcular');
  const btnPdf = document.getElementById('btnPdf');
  const resultadoSection = document.getElementById('resultadoSection');
  const resultadoSono = document.getElementById('resultadoSono');
  const resultadoVigilia = document.getElementById('resultadoVigilia');

  // Exibir frequência se paciente relata bruxismo no sono
  function updateFreqSono() {
    const selected = Array.from(sonoRadios).find(r => r.checked);
    if (selected && selected.value === 'sim') {
      freqSonoGroup.style.display = 'block';
    } else {
      freqSonoGroup.style.display = 'none';
    }
  }
  sonoRadios.forEach(radio => {
    radio.addEventListener('change', updateFreqSono);
  });

  // Campo de outros medicamentos
  outrosMedCheckbox.addEventListener('change', () => {
    if (outrosMedCheckbox.checked) {
      outrosMedTexto.style.display = 'block';
    } else {
      outrosMedTexto.style.display = 'none';
      outrosMedTexto.value = '';
    }
  });

  // Exibir quantidade de cafeína se selecionado
  function updateCafeina() {
    const selected = Array.from(cafeinaRadios).find(r => r.checked);
    if (selected && selected.value === 'sim') {
      qntCafeinaGroup.style.display = 'block';
    } else {
      qntCafeinaGroup.style.display = 'none';
      document.getElementById('qntCafeina').value = '';
    }
  }
  cafeinaRadios.forEach(radio => {
    radio.addEventListener('change', updateCafeina);
  });

  // Exibir detalhes da placa oclusal quando selecionado
  function updatePlaca() {
    const selected = Array.from(placaOclusalRadios).find(r => r.checked);
    if (selected && selected.value === 'sim') {
      placaDetalhes.style.display = 'block';
    } else {
      placaDetalhes.style.display = 'none';
      // Resetar campos internos
      Array.from(document.getElementsByName('placaMarcas')).forEach(r => (r.checked = false));
      Array.from(document.getElementsByName('tipoMarca')).forEach(r => (r.checked = false));
    }
  }
  placaOclusalRadios.forEach(radio => {
    radio.addEventListener('change', updatePlaca);
  });

  // Função de cálculo da classificação
  function calcularClassificacao() {
    // Self-report do sono
    const sonoSelf = Array.from(sonoRadios).find(r => r.checked && r.value === 'sim') ? true : false;
    // Self-report de vigília: aperta dentes ou tensão mandibular
    const vigiliaAperta = Array.from(document.getElementsByName('vigiliaAperta')).find(r => r.checked && r.value === 'sim') ? true : false;
    const tensaoMandibula = Array.from(document.getElementsByName('tensaoMandibula')).find(r => r.checked && r.value === 'sim') ? true : false;
    const vigiliaSelf = vigiliaAperta || tensaoMandibula;

    // Sinais clínicos
    const masseterPresente = Array.from(document.getElementsByName('masseter')).find(r => r.checked && r.value === 'presente') ? true : false;
    const mordidaLabios = Array.from(document.getElementsByName('mordidaLabios')).find(r => r.checked && r.value === 'sim') ? true : false;
    const mordidaBochechas = Array.from(document.getElementsByName('mordidaBochechas')).find(r => r.checked && r.value === 'sim') ? true : false;
    const mordidaLingua = Array.from(document.getElementsByName('mordidaLingua')).find(r => r.checked && r.value === 'sim') ? true : false;
    const desgasteValor = parseInt(document.getElementById('desgasteDental').value, 10);
    const placaMarcas = Array.from(document.getElementsByName('placaMarcas')).find(r => r.checked && r.value === 'sim') ? true : false;

    // Determinar se há sinais clínicos (qualquer um dos parâmetros acima)
    const sinaisClinicos = masseterPresente || mordidaLabios || mordidaBochechas || mordidaLingua || (desgasteValor > 0) || placaMarcas;

    // Classificação para bruxismo do sono
    let classificacaoSono;
    if (sonoSelf && sinaisClinicos) {
      classificacaoSono = 'Bruxismo do Sono Clinicamente Presente';
    } else {
      classificacaoSono = 'Bruxismo do Sono Clinicamente Ausente';
    }

    // Classificação para bruxismo da vigília
    let classificacaoVigilia;
    if (vigiliaSelf && sinaisClinicos) {
      classificacaoVigilia = 'Bruxismo da Vigília Clinicamente Presente';
    } else {
      classificacaoVigilia = 'Bruxismo da Vigília Clinicamente Ausente';
    }

    // Exibir resultados
    resultadoSono.textContent = classificacaoSono;
    resultadoVigilia.textContent = classificacaoVigilia;
    resultadoSection.style.display = 'block';

    // Ativar botão de PDF após cálculo
    btnPdf.disabled = false;
  }

  btnCalcular.addEventListener('click', () => {
    calcularClassificacao();
  });

  // Geração de PDF/impressão
  btnPdf.addEventListener('click', () => {
    window.print();
  });
});