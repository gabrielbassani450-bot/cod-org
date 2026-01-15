import { Cliente, APIClient } from './classes.js';
import { validarEmail, renderizarLista, mostrarMensagem } from './utils.js';

const api = new APIClient('https://crudcrud.com/api/1826009527f14b63b9547f6ab6016971/clientes');

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('clienteForm');
    const clientesList = document.getElementById('clientesList');

    const carregarClientes = async () => {
        try {
            const clientes = await api.getClientes();
            renderizarLista(clientes, clientesList);
        } catch (error) {
            console.error(error);
            mostrarMensagem('Erro ao carregar clientes', 'error');
        }
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();

        if (!nome || !validarEmail(email)) {
            mostrarMensagem('Nome e email válidos são obrigatórios', 'error');
            return;
        }

        const cliente = new Cliente(nome, email);
        try {
            await api.createCliente(cliente);
            form.reset();
            carregarClientes();
            mostrarMensagem('Cliente cadastrado com sucesso', 'success');
        } catch (error) {
            console.error(error);
            mostrarMensagem('Erro ao cadastrar cliente', 'error');
        }
    });

    clientesList.addEventListener('click', async (e) => {
        if (e.target.tagName === 'BUTTON') {
            const id = e.target.getAttribute('data-id');
            try {
                await api.deleteCliente(id);
                carregarClientes();
                mostrarMensagem('Cliente excluído com sucesso', 'success');
            } catch (error) {
                console.error(error);
                mostrarMensagem('Erro ao excluir cliente', 'error');
            }
        }
    });

    carregarClientes();
});