export const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const criarElementoCliente = (cliente) => {
    const li = document.createElement('li');
    li.innerHTML = `${cliente.nome} - ${cliente.email} <button data-id="${cliente._id}">Excluir</button>`;
    return li;
};

export const renderizarLista = (clientes, listaElement) => {
    const elementos = clientes.map(criarElementoCliente);
    listaElement.innerHTML = '';
    elementos.forEach(el => listaElement.appendChild(el));
};

export const mostrarMensagem = (mensagem, tipo = 'info') => {
    const msgDiv = document.createElement('div');
    msgDiv.textContent = mensagem;
    msgDiv.className = `mensagem ${tipo}`;
    document.body.appendChild(msgDiv);
    setTimeout(() => msgDiv.remove(), 3000);
};