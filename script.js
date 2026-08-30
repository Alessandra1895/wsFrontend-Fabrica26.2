const URL_BASE_API = 'https://overfast-api.tekrop.fr';

const listaHeroisEl = document.getElementById('listaHerois');
const campoBusca = document.getElementById('campoBusca');

function limparContainer(container) {
    container.innerHTML = '';
}

function exibirCarregamento(container) {
    limparContainer(container);
    const wrapper = document.createElement('div');
    wrapper.className = 'container-carregamento';
    const spinner = document.createElement('div');
    spinner.className = 'spinner';
    wrapper.appendChild(spinner);
    const texto = document.createElement('p');
    texto.textContent = 'Carregando heróis...';
    wrapper.appendChild(texto);
    container.appendChild(wrapper);
}

function exibirErro(container, mensagem) {
    limparContainer(container);
    const div = document.createElement('div');
    div.className = 'erro';
    div.textContent = '❌ ' + mensagem;
    container.appendChild(div);
}

function exibirSemResultados(container) {
    limparContainer(container);
    const div = document.createElement('div');
    div.className = 'sem-resultados';
    div.textContent = 'Nenhum herói encontrado.';
    container.appendChild(div);
}

// Fallback para quando a API estiver indisponível
const HEROIS_MOCK = [
    { id: 'tracer', nome: 'Tracer', funcao: 'DPS', retrato: 'https://overfast-api.tekrop.fr/images/portraits/tracer.png' },
    { id: 'reaper', nome: 'Reaper', funcao: 'DPS', retrato: 'https://overfast-api.tekrop.fr/images/portraits/reaper.png' },
    { id: 'reinhardt', nome: 'Reinhardt', funcao: 'Tanque', retrato: 'https://overfast-api.tekrop.fr/images/portraits/reinhardt.png' },
    { id: 'mercy', nome: 'Mercy', funcao: 'Suporte', retrato: 'https://overfast-api.tekrop.fr/images/portraits/mercy.png' },
    { id: 'genji', nome: 'Genji', funcao: 'DPS', retrato: 'https://overfast-api.tekrop.fr/images/portraits/genji.png' },
    { id: 'dva', nome: 'D.Va', funcao: 'Tanque', retrato: 'https://overfast-api.tekrop.fr/images/portraits/dva.png' },
    { id: 'lucio', nome: 'Lúcio', funcao: 'Suporte', retrato: 'https://overfast-api.tekrop.fr/images/portraits/lucio.png' },
    { id: 'ana', nome: 'Ana', funcao: 'Suporte', retrato: 'https://overfast-api.tekrop.fr/images/portraits/ana.png' }
];

async function buscarHerois() {
    try {
        const resposta = await fetch(`${URL_BASE_API}/heroes`);
        if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
        return resposta.json();
    } catch {
        console.warn('API offline – usando dados mockados');
        return HEROIS_MOCK;
    }
}

function renderizarListaHerois(container, herois) {
    limparContainer(container);

    if (!herois || herois.length === 0) {
        exibirSemResultados(container);
        return;
    }

    herois.forEach(heroi => {
        const cartao = document.createElement('div');
        cartao.className = 'cartao-heroi';

        const img = document.createElement('img');
        img.src = heroi.retrato || heroi.portrait || 'https://via.placeholder.com/120x120?text=Heroi';
        img.alt = heroi.nome || heroi.name || 'Herói';
        img.loading = 'lazy';
        cartao.appendChild(img);

        const nome = document.createElement('h3');
        nome.textContent = heroi.nome || heroi.name || 'Desconhecido';
        cartao.appendChild(nome);

        const funcao = document.createElement('span');
        funcao.className = 'funcao';
        funcao.textContent = heroi.funcao || heroi.role || 'N/A';
        cartao.appendChild(funcao);

        // Alerta sem o ID (agora mostra apenas Nome e Função)
        cartao.addEventListener('click', () => {
            alert(`Herói: ${heroi.nome || heroi.name}\nFunção: ${heroi.funcao || heroi.role}`);
        });

        container.appendChild(cartao);
    });
}

function filtrarHerois(herois, termo) {
    const termoLimpo = termo.toLowerCase().trim();
    if (termoLimpo === '') {
        renderizarListaHerois(listaHeroisEl, herois);
        return;
    }
    const filtrados = herois.filter(heroi => {
        const nomeHeroi = (heroi.nome || heroi.name || '').toLowerCase();
        return nomeHeroi.includes(termoLimpo);
    });
    renderizarListaHerois(listaHeroisEl, filtrados);
}

let todosHerois = [];

// Garante que o loading fique visível por pelo menos 500ms
async function inicializar() {
    const inicio = Date.now();
    exibirCarregamento(listaHeroisEl);

    try {
        todosHerois = await buscarHerois();
        const decorrido = Date.now() - inicio;
        if (decorrido < 500) {
            await new Promise(resolve => setTimeout(resolve, 500 - decorrido));
        }
        renderizarListaHerois(listaHeroisEl, todosHerois);
        campoBusca.addEventListener('input', () => {
            filtrarHerois(todosHerois, campoBusca.value);
        });
    } catch (erro) {
        const decorrido = Date.now() - inicio;
        if (decorrido < 500) {
            await new Promise(resolve => setTimeout(resolve, 500 - decorrido));
        }
        exibirErro(listaHeroisEl, `Erro ao carregar heróis: ${erro.message}`);
    }
}

document.addEventListener('DOMContentLoaded', inicializar);