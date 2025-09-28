// Configuración base de la API
const API_BASE_URL = 'https://localhost:7000/api'; 
// Funciones para Productos
class ProductosAPI {
    static async obtenerTodos() {
        const response = await fetch(`${API_BASE_URL}/Productos`);
        return await response.json();
    }

    static async obtenerPorId(id) {
        const response = await fetch(`${API_BASE_URL}/Productos/${id}`);
        return await response.json();
    }

    static async crear(producto) {
        const response = await fetch(`${API_BASE_URL}/Productos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(producto)
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error);
        }

        return await response.json();
    }

    static async actualizar(id, producto) {
        const response = await fetch(`${API_BASE_URL}/Productos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(producto)
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error);
        }

        return response;
    }

    static async eliminar(id) {
        const response = await fetch(`${API_BASE_URL}/Productos/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Error al eliminar el producto');
        }

        return response;
    }
}

// Funciones para Tipos de Producto
class TiposProductoAPI {
    static async obtenerTodos() {
        const response = await fetch(`${API_BASE_URL}/TiposProducto`);
        return await response.json();
    }

    static async crear(tipo) {
        const response = await fetch(`${API_BASE_URL}/TiposProducto`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tipo)
        });
        return await response.json();
    }

    static async actualizar(id, tipo) {
        const response = await fetch(`${API_BASE_URL}/TiposProducto/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tipo)
        });
        return response;
    }

    static async eliminar(id) {
        const response = await fetch(`${API_BASE_URL}/TiposProducto/${id}`, {
            method: 'DELETE'
        });
        return response;
    }
}

// Funciones para Orígenes de Producto
class OrigenesProductoAPI {
    static async obtenerTodos() {
        const response = await fetch(`${API_BASE_URL}/OrigenesProducto`);
        return await response.json();
    }

    static async crear(origen) {
        const response = await fetch(`${API_BASE_URL}/OrigenesProducto`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(origen)
        });
        return await response.json();
    }

    static async actualizar(id, origen) {
        const response = await fetch(`${API_BASE_URL}/OrigenesProducto/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(origen)
        });
        return response;
    }

    static async eliminar(id) {
        const response = await fetch(`${API_BASE_URL}/OrigenesProducto/${id}`, {
            method: 'DELETE'
        });
        return response;
    }
}