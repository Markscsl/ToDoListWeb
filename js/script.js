let tarefasDB = [];

let botaoAbrirModal = document.getElementById('abrir-modal');
let botaoDeCancelar = document.getElementById('botao-cancelar');
let modal = document.getElementById('modal-tarefas');
let botaoSalvarTask = document.getElementById('botao-salvar');
let taskInput = document.getElementById('input-nova-tarefa');
let listaTask = document.getElementById('lista-tarefas');
let taskVazia = document.getElementById('tarefa-vazia');
let buscar = document.getElementById('input-busca');
let selectFiltro = document.getElementById('select-field');


buscar.addEventListener('input', renderizarTarefas);
selectFiltro.addEventListener('change', renderizarTarefas);
botaoAbrirModal.addEventListener('click', exibirModal);
botaoDeCancelar.addEventListener('click', fecharModal);
botaoSalvarTask.addEventListener('click', salvarTarefa);


function exibirModal() {
    modal.style.display = "flex"
};

function fecharModal() {
    modal.style.display = "none"
};

function salvarTarefa() {

    let novaTarefa = {
        id: Date.now(),
        titulo: taskInput.value,
        concluida: false
    };

    tarefasDB.push(novaTarefa);

    taskInput.value = "";

    salvarNoStorage();

    fecharModal();

    renderizarTarefas();
};

function renderizarTarefas() {
    let termoBusca = buscar.value.toLowerCase();
    let valorFiltro = selectFiltro.value;

    let listaFiltrada = tarefasDB.filter(tarefa => {
        let bateComBusca = tarefa.titulo.toLowerCase().includes(termoBusca);
        
        let bateComFiltro = true;
        if (valorFiltro === 'concluidas') {
            bateComFiltro = tarefa.concluida === true;
        } else if (valorFiltro === 'pendentes') {
            bateComFiltro = tarefa.concluida === false;
        }

        return bateComBusca && bateComFiltro;
    });

    if (listaFiltrada.length == 0) {
        taskVazia.style.display = "block";
    } else {
        taskVazia.style.display = "none";
    }

    listaTask.innerHTML = "";

    listaFiltrada.forEach(function (tarefa) {
        let htmlDaTask = `
            <li class="tarefas">
                <div>
                    <input type="checkbox" onclick="concluirTarefa(${tarefa.id})" ${tarefa.concluida ? 'checked' : ''}>
                    <span class="${tarefa.concluida ? 'riscado' : ''}">${tarefa.titulo}</span>
                </div>
                <i onclick="deletarTarefa(${tarefa.id})" class="fa-solid fa-trash"></i>
            </li>
        `;
        listaTask.innerHTML += htmlDaTask;
    });
}

function concluirTarefa(tarefaId) {
    let tarefaEncontrada = tarefasDB.find(x => x.id == tarefaId);

    tarefaEncontrada.concluida = !tarefaEncontrada.concluida

    salvarNoStorage();

    renderizarTarefas();
}

function deletarTarefa(tarefaId) {
    let filtro = tarefasDB.filter(x => x.id !== tarefaId);

    tarefasDB = filtro;

    salvarNoStorage();

    renderizarTarefas();
}

function salvarNoStorage() {
    let dadosEmTexto = JSON.stringify(tarefasDB);

    localStorage.setItem('minhasTarefas', dadosEmTexto);
}

function carregarDoStorage() {
    let jsonSalvo = localStorage.getItem('minhasTarefas');

    if (jsonSalvo !== null) {
        tarefasDB = JSON.parse(jsonSalvo);
    }
}

carregarDoStorage();
renderizarTarefas();