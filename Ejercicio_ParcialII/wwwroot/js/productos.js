// Variables globales
let productos = [];
let tiposProducto = [];
let origenesProducto = [];
let productoEditando = null;

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function () {
    cargarDatosIniciales();
    configurarEventos();
});

// Cargar datos iniciales
async function cargarDatosIniciales() {
    try {
        await Promise.all([
            cargarProductos(),
            cargarTiposProducto(),
            cargarOrigenesProducto()
        ]);
    } catch (error) {
        mostrarError('Error al cargar los datos: ' + error.message);
    }
}

// Cargar productos
async function cargarProductos() {
    productos = await ProductosAPI.obtenerTodos();
    mostrarProductos();
}

// Cargar tipos de producto
async function cargarTiposProducto() {
    tiposProducto = await TiposProductoAPI.obtenerTodos();
    llenarSelectTipo();
}

// Cargar orígenes de producto
async function cargarOrigenesProducto() {
    origenesProducto = await OrigenesProductoAPI.obtenerTodos();
    llenarSelectOrigen();
}

// Llenar select de tipos
function llenarSelectTipo() {
    const select = document.getElementById('tipo');
    select.innerHTML = '<option value="">Seleccione un tipo</option>';

    tiposProducto.forEach(tipo => {
        const option = document.createElement('option');
        option.value = tipo.idTipoProducto;
        option.textContent = tipo.nombreTipo;
        select.appendChild(option);
    });
}

// Llenar select de orígenes
function llenarSelectOrigen() {
    const select = document.getElementById('origen');
    select.innerHTML = '<option value="">Seleccione un origen</option>';

    origenesProducto.forEach(origen => {
        const option = document.createElement('option');
        option.value = origen.idOrigen;
        option.textContent = origen.nombreOrigen;
        select.appendChild(option);
    });
}

// Mostrar productos en la tabla
function mostrarProductos() {
    const cuerpoTabla = document.getElementById('cuerpo-tabla');
    cuerpoTabla.innerHTML = '';

    productos.forEach(producto => {
        const fila = document.createElement('tr');

        // Buscar nombres de tipo y origen
        const tipo = tiposProducto.find(t => t.idTipoProducto === producto.idTipoProducto);
        const origen = origenesProducto.find(o => o.idOrigen === producto.idOrigen);

        fila.innerHTML = `
            <td>${producto.codigoProducto}</td>
            <td>${producto.nombre}</td>
            <td>${producto.descripcion}</td>
            <td>$${producto.precio.toFixed(2)}</td>
            <td>${producto.stock}</td>
            <td>${tipo ? tipo.nombreTipo : 'N/A'}</td>
            <td>${origen ? origen.nombreOrigen : 'N/A'}</td>
            <td>
                <button class="btn btn-sm btn-warning me-1" onclick="editarProducto(${producto.idProducto})">Editar</button>
                <button class="btn btn-sm btn-danger" onclick="solicitarEliminarProducto(${producto.idProducto})">Eliminar</button>
            </td>
        `;

        cuerpoTabla.appendChild(fila);
    });
}

// Configurar eventos del formulario
function configurarEventos() {
    const form = document.getElementById('producto-form');
    form.addEventListener('submit', manejarEnvioFormulario);

    document.getElementById('btn-cancelar').addEventListener('click', cancelarEdicion);
    document.getElementById('btn-confirmar-eliminar').addEventListener('click', confirmarEliminarProducto);

    // Validación en tiempo real para código único
    document.getElementById('codigo').addEventListener('blur', validarCodigoUnico);
}

// Manejar envío del formulario
async function manejarEnvioFormulario(event) {
    event.preventDefault();

    if (!validarFormulario()) {
        return;
    }

    const producto = obtenerDatosFormulario();

    try {
        if (productoEditando) {
            await ProductosAPI.actualizar(productoEditando.idProducto, producto);
            mostrarExito('Producto actualizado correctamente');
        } else {
            await ProductosAPI.crear(producto);
            mostrarExito('Producto creado correctamente');
        }

        await cargarProductos();
        limpiarFormulario();
        cancelarEdicion();
    } catch (error) {
        if (error.message.includes('código de producto ya existe')) {
            mostrarError('El código de producto ya existe. Por favor, use un código único.');
        } else {
            mostrarError('Error al guardar el producto: ' + error.message);
        }
    }
}

// Validar formulario
function validarFormulario() {
    const campos = ['codigo', 'nombre', 'descripcion', 'precio', 'stock', 'tipo', 'origen'];
    let valido = true;

    campos.forEach(campo => {
        const elemento = document.getElementById(campo);
        if (!elemento.value.trim()) {
            elemento.classList.add('is-invalid');
            valido = false;
        } else {
            elemento.classList.remove('is-invalid');
        }
    });

    if (!valido) {
        mostrarError('Por favor, complete todos los campos obligatorios.');
    }

    return valido;
}

// Validar código único
async function validarCodigoUnico() {
    const codigo = document.getElementById('codigo').value.trim();
    const codigoError = document.getElementById('codigo-error');

    if (!codigo) return;

    // Si estamos editando, no validar contra el producto actual
    const idExcluir = productoEditando ? productoEditando.idProducto : null;

    const existe = productos.some(p =>
        p.codigoProducto === codigo &&
        (!idExcluir || p.idProducto !== idExcluir)
    );

    if (existe) {
        document.getElementById('codigo').classList.add('is-invalid');
        codigoError.textContent = 'Este código de producto ya existe.';
    } else {
        document.getElementById('codigo').classList.remove('is-invalid');
        codigoError.textContent = '';
    }
}

// Obtener datos del formulario
function obtenerDatosFormulario() {
    return {
        codigoProducto: document.getElementById('codigo').value.trim(),
        nombre: document.getElementById('nombre').value.trim(),
        descripcion: document.getElementById('descripcion').value.trim(),
        precio: parseFloat(document.getElementById('precio').value),
        stock: parseInt(document.getElementById('stock').value),
        idTipoProducto: parseInt(document.getElementById('tipo').value),
        idOrigen: parseInt(document.getElementById('origen').value)
    };
}

// Editar producto
async function editarProducto(id) {
    try {
        productoEditando = await ProductosAPI.obtenerPorId(id);
        llenarFormulario(productoEditando);
        document.getElementById('form-title').textContent = 'Editar Producto';
        document.getElementById('btn-cancelar').style.display = 'inline-block';
        document.getElementById('codigo').focus();
    } catch (error) {
        mostrarError('Error al cargar el producto: ' + error.message);
    }
}

// Llenar formulario con datos
function llenarFormulario(producto) {
    document.getElementById('producto-id').value = producto.idProducto;
    document.getElementById('codigo').value = producto.codigoProducto;
    document.getElementById('nombre').value = producto.nombre;
    document.getElementById('descripcion').value = producto.descripcion;
    document.getElementById('precio').value = producto.precio;
    document.getElementById('stock').value = producto.stock;
    document.getElementById('tipo').value = producto.idTipoProducto;
    document.getElementById('origen').value = producto.idOrigen;
}

// Cancelar edición
function cancelarEdicion() {
    productoEditando = null;
    limpiarFormulario();
    document.getElementById('form-title').textContent = 'Agregar Nuevo Producto';
    document.getElementById('btn-cancelar').style.display = 'none';
}

// Limpiar formulario
function limpiarFormulario() {
    document.getElementById('producto-form').reset();
    document.querySelectorAll('.is-invalid').forEach(el => {
        el.classList.remove('is-invalid');
    });
}

// Solicitar eliminar producto
function solicitarEliminarProducto(id) {
    const producto = productos.find(p => p.idProducto === id);
    if (producto) {
        document.getElementById('btn-confirmar-eliminar').dataset.id = id;
        new bootstrap.Modal(document.getElementById('confirmarEliminarModal')).show();
    }
}

// Confirmar eliminación
async function confirmarEliminarProducto() {
    const id = document.getElementById('btn-confirmar-eliminar').dataset.id;

    try {
        await ProductosAPI.eliminar(id);
        mostrarExito('Producto eliminado correctamente');
        await cargarProductos();
        bootstrap.Modal.getInstance(document.getElementById('confirmarEliminarModal')).hide();
    } catch (error) {
        mostrarError('Error al eliminar el producto: ' + error.message);
    }
}

// Mostrar mensaje de éxito
function mostrarExito(mensaje) {
    mostrarMensaje(mensaje, 'success');
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
    mostrarMensaje(mensaje, 'danger');
}

// Mostrar mensaje
function mostrarMensaje(mensaje, tipo) {
    // Crear alerta Bootstrap
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo} alert-dismissible fade show`;
    alerta.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Insertar al inicio del container
    const container = document.querySelector('.container');
    container.insertBefore(alerta, container.firstChild);

    // Auto-eliminar después de 5 segundos
    setTimeout(() => {
        if (alerta.parentNode) {
            alerta.remove();
        }
    }, 5000);
}