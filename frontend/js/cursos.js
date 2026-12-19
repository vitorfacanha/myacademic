const listaCursos = document.getElementById('lista-cursos');
const formCurso = document.getElementById('form-curso');
const mensagem = document.getElementById('mensagem');

const tituloFormulario = document.getElementById('titulo-formulario');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');

let cursoEmEdicao = null;

// CONSULTAR CURSOS

async function carregarCursos() {
    try {
        const resposta = await fetch('/api/cursos');

        if (!resposta.ok) {
            throw new Error('Erro ao consultar cursos.');
        }

        const cursos = await resposta.json();

        listaCursos.innerHTML = '';

        if (cursos.length === 0) {
            listaCursos.textContent = 'Nenhum curso cadastrado.';
            return;
        }

        cursos.forEach(curso => {
            const card = document.createElement('div');

            const nome = document.createElement('h3');
            nome.textContent = curso.nome;

            const instituicao = document.createElement('p');
            instituicao.textContent = curso.instituicao || 'Instituição não informada';

            const semestre = document.createElement('p');
            semestre.textContent = `${curso.semestre_atual}º semestre de ${curso.total_semestres}`;

            const btnEditar = document.createElement('button');
            btnEditar.textContent = 'Editar';
            btnEditar.addEventListener('click', () => editarCurso(curso));

            const btnExcluir = document.createElement('button');
            btnExcluir.textContent = 'Excluir';
            btnExcluir.addEventListener('click', () => excluirCurso(curso.id));

            card.appendChild(nome);
            card.appendChild(instituicao);
            card.appendChild(semestre);
            card.appendChild(btnEditar);
            card.appendChild(btnExcluir);

            listaCursos.appendChild(card);
        });

    } catch (erro) {
        listaCursos.textContent = 'Não foi possível carregar os cursos.';
        console.error(erro);
    }
}

// CADASTRAR OU ATUALIZAR CURSO

formCurso.addEventListener('submit', async (event) => {
    event.preventDefault();

    const curso = {
        nome: document.getElementById('nome').value,
        instituicao: document.getElementById('instituicao').value,
        total_semestres: Number(document.getElementById('total-semestres').value),
        semestre_atual: Number(document.getElementById('semestre-atual').value),
        data_inicio: document.getElementById('data-inicio').value || null
    };

    const editando = cursoEmEdicao !== null;

    const url = editando
        ? `/api/cursos/${cursoEmEdicao}`
        : '/api/cursos';

    const metodo = editando ? 'PUT' : 'POST';

    btnSalvar.disabled = true;

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(curso)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao salvar curso.');
        }

        mensagem.textContent = editando
            ? 'Curso atualizado com sucesso!'
            : 'Curso cadastrado com sucesso!';

        limparFormulario();

        await carregarCursos();

    } catch (erro) {
        mensagem.textContent = erro.message;

    } finally {
        btnSalvar.disabled = false;
    }
});

// EDITAR CURSO

function editarCurso(curso) {
    cursoEmEdicao = curso.id;

    document.getElementById('nome').value = curso.nome;
    document.getElementById('instituicao').value = curso.instituicao || '';
    document.getElementById('total-semestres').value = curso.total_semestres;
    document.getElementById('semestre-atual').value = curso.semestre_atual;
    document.getElementById('data-inicio').value =
        curso.data_inicio ? curso.data_inicio.slice(0, 10) : '';

    tituloFormulario.textContent = 'Editar curso';
    btnSalvar.textContent = 'Salvar alterações';
    btnCancelar.hidden = false;

    mensagem.textContent = '';
}

// EXCLUIR CURSO

async function excluirCurso(id) {
    const confirmar = confirm('Deseja realmente excluir este curso?');

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`/api/cursos/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao excluir curso.');
        }

        mensagem.textContent = 'Curso excluído com sucesso!';

        if (cursoEmEdicao === id) {
            limparFormulario();
        }

        await carregarCursos();

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// LIMPAR FORMULÁRIO

function limparFormulario() {
    cursoEmEdicao = null;

    formCurso.reset();

    tituloFormulario.textContent = 'Adicionar curso';
    btnSalvar.textContent = 'Cadastrar curso';
    btnCancelar.hidden = true;
}

btnCancelar.addEventListener('click', limparFormulario);

carregarCursos();