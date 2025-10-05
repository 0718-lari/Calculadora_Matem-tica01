const inputsDiv = document.getElementById('inputs');
const opcao = document.getElementById('opcao');
const convSelect = document.getElementById('convensao');
const resultado = document.getElementById('resultado');
const btnCalcular = document.getElementById('calculFar'); // bate com o HTML

// Função para atualizar os campos de input de acordo com o tipo escolhido
function atualizarCampos() {
    const tipo = opcao.value;
    let campos = '';

    if (tipo === 'altura') {
        campos = `
         <input type="number" id="angulo" placeholder="Ângulo (em graus)" step="any">
         <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    } else if (tipo === 'distancia') {
        campos = `
         <input type="number" id="angulo" placeholder="Ângulo (em graus)" step="any">
         <input type="number" id="altura" placeholder="Altura (m)" step="any">
        `;
    } else if (tipo === 'angulo') {
        campos = `
         <input type="number" id="altura" placeholder="Altura (m)" step="any">
         <input type="number" id="distancia" placeholder="Distância (m)" step="any">
        `;
    }

    inputsDiv.innerHTML = campos;
    resultado.innerHTML = '';
}

// Função para calcular de acordo com a escolha do usuário
function calcular() {
    const tipo = opcao.value;
    const conv = convSelect.value;
    let res = 0;

    const angulo = parseFloat(document.getElementById('angulo')?.value);
    const altura = parseFloat(document.getElementById('altura')?.value);
    const distancia = parseFloat(document.getElementById('distancia')?.value);

    // Verifica se todos os campos necessários estão preenchidos
    if ((tipo === 'altura' && (isNaN(angulo) || isNaN(distancia))) ||
        (tipo === 'distancia' && (isNaN(angulo) || isNaN(altura))) ||
        (tipo === 'angulo' && (isNaN(altura) || isNaN(distancia)))) {
        resultado.innerHTML = 'Preencha todos os campos!';
        return;
    }

    // Cálculos
    if (tipo === 'altura') {
        if (conv === 'codigo') {
            res = distancia * Math.tan(angulo * Math.PI / 180);
        } else {
            res = distancia / Math.tan(angulo * Math.PI / 180);
        }
        resultado.innerHTML = `Altura = ${res.toFixed(2)} m`;
    }

    if (tipo === 'distancia') {
        if (conv === 'codigo') {
            res = altura / Math.tan(angulo * Math.PI / 180);
        } else {
            res = altura * Math.tan(angulo * Math.PI / 180);
        }
        resultado.innerHTML = `Distância = ${res.toFixed(2)} m`;
    }

    if (tipo === 'angulo') {
        if (conv === 'codigo') {
            res = Math.atan(altura / distancia) * (180 / Math.PI);
        } else {
            res = Math.atan(distancia / altura) * (180 / Math.PI);
        }
        resultado.innerHTML = `Ângulo = ${res.toFixed(2)}°`;
    }
}

// Eventos
opcao.addEventListener('change', atualizarCampos);
convSelect.addEventListener('change', atualizarCampos);
btnCalcular.addEventListener('click', calcular);

// Inicializa campos
atualizarCampos();
