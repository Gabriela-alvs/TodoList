
const tarefas = []; 

// Coloca a tarefa na lista
function adicionarTarefa() {
    const campoNome = document.getElementById('nome');
    const campoHoras = document.getElementById('horas');

    if (!campoNome.value || !campoHoras.value) {
        return alert("Preencha o nome e as horas!");
}


    const novaTarefa = {
        id: Date.now(), //Transforma a data que escrevemos em ID
        nome: campoNome.value, //Coloca valor na ficha
        horas: parseFloat(campoHoras.value) //Converte para decimal
};

    tarefas.push(novaTarefa); 


    campoNome.value = '';
    campoHoras.value = '';
        
    atualizarTela(); 
}

//Remove a Tarefa 
function removerTarefa(id) {
    const index = tarefas.findIndex(t => t.id === id); 
    tarefas.splice(index, 1); 
    atualizarTela(); 
}

//Função que redesenha a tela
function atualizarTela() {
        
        const valorHora = parseFloat(document.getElementById('valorHora').value) || 0; 

        const corpoTabela = document.getElementById('lista');
        const selectUrgencias = document.getElementById('urgencias').value;

        let multiplicador = 1;

        if (selectUrgencias === "Urgente") {
            multiplicador = 1.20; // +20%
        } else if (selectUrgencias === "muitaUrgencia") {
            multiplicador = 1.50; // +50%
        }
        
        corpoTabela.innerHTML = ''; 

    tarefas.forEach(t => { 
        const subtotal = t.horas * valorHora * multiplicador; //Calcula o subtotal.
        corpoTabela.innerHTML += 
       
        `<tr>
            <td>${t.nome}</td>
            <td>${t.horas}h</td>
            <td>R$ ${subtotal.toFixed(2)}</td>
            <td><button onclick="removerTarefa(${t.id})
            "style="color:red">Apagar</button></td>
        </tr>`;
    });
}

//Função que mostra o resultado
function mostrarOrcamento() {
    const valorHora = parseFloat(document.getElementById('valorHora').value); //Valor da hora
    const areaResumo = document.getElementById('conteudo-orcamento'); 
    const imposto = parseFloat(document.getElementById('imposto').value) || 0; //Valor do imposto

    if (valorHora > 0 && valorHora <= 24) {
        alert('⚠️ Alerta de Preços! Muito baixo.');
    }

    areaResumo.innerHTML = tarefas.map(t => { //Transforma cada tarefa em um parágrafo com o cálculo detalhado.
        const custo = t.horas * valorHora;
        return `<p>${t.nome}: ${t.horas}h x R$${valorHora} = <b>R$ ${custo.toFixed(2)}</b></p>`; 
    }).join(''); //Junta tudo para colocar na tela.

    let multiplicador = 1;

    if (selectUrgencias === "Urgente") {
        multiplicador = 1.20; // +20%
    } else if (selectUrgencias === "muitaUrgencia") {
        multiplicador = 1.50; // +50%
    }

    const somaBruta = tarefas.reduce((acc, t) => acc + (t.horas * valorHora), 0); // calcula o valor de cada tarefa da lista e coloca no acumulador.
    const totalImposto = somaBruta * (1 + imposto / 100); //Fórmula do imposto
    const totalFinal = totalImposto + multiplicador;

    document.getElementById('total-final').innerText = `Total Geral (com ${imposto}% imposto): R$ ${totalFinal.toFixed(2)}`; //Total Geral com o resultado final.
    document.getElementById('orcamento').style.display = 'block'; //Faz o quadro de resumo aparecer para o usuário.
}