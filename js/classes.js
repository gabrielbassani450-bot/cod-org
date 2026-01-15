export class Cliente {
    constructor(nome, email, id = null) {
        this.nome = nome;
        this.email = email;
        this.id = id;
    }
}

export class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async getClientes() {
        const response = await fetch(this.baseURL);
        if (!response.ok) throw new Error('Erro ao buscar clientes');
        return response.json();
    }

    async createCliente(cliente) {
        const response = await fetch(this.baseURL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cliente)
        });
        if (!response.ok) throw new Error('Erro ao criar cliente');
        return response.json();
    }

    async deleteCliente(id) {
        const response = await fetch(`${this.baseURL}/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Erro ao excluir cliente');
        return response;
    }
}