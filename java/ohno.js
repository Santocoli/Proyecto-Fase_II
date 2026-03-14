let catalogoCentral = [
    { nombre: "Empanada", precio: 1, imagen: "imagenes/empanada.jpg" },
    { nombre: "Refresco", precio: 2, imagen: "imagenes/refresco.jpg" },
    { nombre: "Papitas fritas", precio: 2, imagen: "imagenes/papas.jpg" },
    { nombre: "Hamburguesa", precio: 6, imagen: "imagenes/hamburguesa.jpg" }
];

let confLealtad = { puntosRequeridos: 150, valorDescuento: 1 };

function mostrarAlerta(mensaje, tipo = 'success') {
    let container = document.getElementById("toast-container");
    let toast = document.createElement("div");
    toast.className = `toast ${tipo}`;
    toast.innerText = mensaje;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = "fadeOut 0.5s forwards";
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

function renderizarCatalogo() {
    let contenedor = document.getElementById("contenedor-productos");
    if(contenedor) {
        contenedor.innerHTML = ""; 
        catalogoCentral.forEach(prod => {
            let botonHTML = `<button onclick="agregarAlCarrito('${prod.nombre}')">Añadir al Carrito</button>`;
            
            contenedor.innerHTML += `
            <div class="producto-card">
                <h3 style="color: #333;">${prod.nombre}</h3>
                <img src="${prod.imagen}" alt="${prod.nombre}" style="width: 100%; height: 130px; object-fit: cover; border-radius: 8px; margin: 10px 0; border: 1px solid #eee;">
                <h2 style="color: #ff8c00; margin: 10px 0;">$${prod.precio}</h2>
                ${botonHTML}
            </div>`;
        });
    }
}

let indiceActual = 0;
const fotos = document.querySelectorAll('.foto-slider'); 
setInterval(() => {
    if(fotos.length > 0) {
        fotos[indiceActual].classList.remove('activa');
        indiceActual = (indiceActual + 1) % fotos.length;
        fotos[indiceActual].classList.add('activa');
    }
}, 3000);

let usuariosRegistrados = {
    "ClienteUCV": { clave: "Central_123", rol: "cliente", primerIngreso: true, puntos: 0 },
    "caja_01": { clave: "Cajero#123", rol: "caja" },
    "adminRoot": { clave: "cafetinAdmin", rol: "administracion" },
    "cocina_01": { clave: "123", rol: "cocina" },
    "reparto_01": { clave: "123", rol: "reparto" }
};

let usuarioActual = ""; 
let pedidosGlobales = []; 
let numeroPedidoGlobal = 1; 
let resenasGlobales = []; 
let reclamosGlobales = []; 

function mostrarVista(idVista) {
    document.getElementById('vista-login').style.display = 'none';
    document.getElementById('vista-registro').style.display = 'none';
    document.getElementById('vista-recuperar').style.display = 'none';
    document.getElementById(idVista).style.display = 'block';
}

function cambiarTabCliente(idTab) {
    document.getElementById('tab-catalogo').style.display = 'none';
    document.getElementById('tab-historial').style.display = 'none';
    document.getElementById('tab-reclamos').style.display = 'none';
    if(idTab === 'tab-catalogo') document.getElementById('tab-catalogo').style.display = 'flex';
    else document.getElementById(idTab).style.display = 'block';
}

function cerrarSesion() {
    document.getElementById('modulo-cliente').style.display = 'none';
    document.getElementById('modulo-admin').style.display = 'none';
    document.getElementById('modulo-caja').style.display = 'none';
    document.getElementById('modulo-cocina').style.display = 'none';
    document.getElementById('modulo-reparto').style.display = 'none';
    document.getElementById('pantalla-autenticacion').style.display = 'flex';
    usuarioActual = ""; 
}

function registrarUsuario() { alert("Simulación: En la Fase II, usa las cuentas predefinidas."); }
function recuperarClave() { alert("Contacte a soporte técnico."); }

function iniciarSesion() {
    let usuario = document.getElementById("usuarioLogin").value.trim();
    let clave = document.getElementById("claveLogin").value.trim();

    if (usuariosRegistrados[usuario] && usuariosRegistrados[usuario].clave === clave) {
        usuarioActual = usuario; 
        let infoUser = usuariosRegistrados[usuario];
        document.getElementById('pantalla-autenticacion').style.display = 'none'; 
        
        if (infoUser.rol === "cliente") {
            document.getElementById('nombre-usuario-display').innerText = `| Hola, ${usuario}`;
            if (infoUser.primerIngreso) {
                mostrarAlerta("🏆 ¡LOGRO DESBLOQUEADO! +150 puntos");
                infoUser.puntos += 150;
                infoUser.primerIngreso = false; 
            }
            actualizarPuntosEnPantalla();
            actualizarHistorialCliente();
            renderizarCatalogo();
            document.getElementById('modulo-cliente').style.display = 'block';
            cambiarTabCliente('tab-catalogo');
        } 
        else if (infoUser.rol === "administracion") { actualizarPanelAdmin(); document.getElementById('modulo-admin').style.display = 'block'; }
        else if (infoUser.rol === "caja") { renderizarPOSCaja(); actualizarPantallaCaja(); document.getElementById('modulo-caja').style.display = 'block'; }
        else if (infoUser.rol === "cocina") { actualizarPantallaCocina(); document.getElementById('modulo-cocina').style.display = 'block'; }
        else if (infoUser.rol === "reparto") { actualizarPantallaReparto(); document.getElementById('modulo-reparto').style.display = 'block'; }
    } else mostrarAlerta("Usuario o contraseña incorrectos.", "error");
}

let totalCarrito = 0;
let itemsCarrito = []; 
let descuentoAplicado = 0; 

function actualizarPuntosEnPantalla() {
    if(usuariosRegistrados[usuarioActual]) {
        document.getElementById("puntos-display").innerText = Math.floor(usuariosRegistrados[usuarioActual].puntos);
    }
}

function agregarAlCarrito(nombre) {
    let producto = catalogoCentral.find(p => p.nombre === nombre); 
    if(producto) {
        document.getElementById("msj-vacio").style.display = "none"; 
        let lista = document.getElementById("lista-carrito");
        let li = document.createElement("li"); 
        let indice = itemsCarrito.length;
        li.id = `item-carrito-${indice}`;
        li.innerHTML = `<span>🛒 ${producto.nombre} - ${producto.precio}</span> <button onclick="eliminarDelCarrito(${indice}, '${producto.nombre}', ${producto.precio})" style="background-color: #d32f2f; color: white; border: none; padding: 3px 8px; border-radius: 4px; cursor: pointer; font-size: 12px; margin-left: 10px;" title="Eliminar producto">❌</button>`;
        lista.appendChild(li); 
        itemsCarrito.push({nombre: producto.nombre, precio: producto.precio, indice: indice}); 
        totalCarrito += producto.precio; 
        document.getElementById("total-carrito").innerText = totalCarrito;
        document.getElementById("cantidad-items").innerText = itemsCarrito.length;
        reindexarCarrito();
    }
}

function reindexarCarrito() {
    let lista = document.getElementById("lista-carrito");
    let items = lista.getElementsByTagName("li");
    for(let i = 0; i < items.length; i++) {
        let producto = catalogoCentral.find(p => items[i].innerHTML.includes(p.nombre));
        if(producto) {
            let btn = items[i].querySelector("button");
            if(btn) {
                btn.setAttribute("onclick", `eliminarDelCarrito(${i}, '${producto.nombre}', ${producto.precio})`);
            }
            items[i].id = `item-carrito-${i}`;
        }
    }
}

function eliminarDelCarrito(indice, nombre, precio) {
    let lista = document.getElementById("lista-carrito");
    let items = lista.getElementsByTagName("li");
    if(items[indice]) {
        items[indice].remove();
        itemsCarrito.splice(indice, 1);
        totalCarrito -= precio;
        document.getElementById("total-carrito").innerText = totalCarrito;
        document.getElementById("cantidad-items").innerText = itemsCarrito.length;
        reindexarCarrito();
        
        if(itemsCarrito.length === 0) {
            document.getElementById("msj-vacio").style.display = "block";
        }
        
        mostrarAlerta(`"${nombre}" eliminado del carrito`);
    }
}

function toggleDireccion() {
    let radios = document.getElementsByName("entrega");
    let inputDir = document.getElementById("direccion-entrega");
    let inputTel = document.getElementById("telefono-entrega");
    if(radios[0].checked) {
        inputDir.style.display = "block"; inputTel.style.display = "block";
    } else {
        inputDir.style.display = "none"; inputTel.style.display = "none";
    }
}

function mostrarOpcionesPago() {
    if (totalCarrito > 0) {
        let radiosEntrega = document.getElementsByName("entrega");
        let entregaSeleccionada = "Delivery";
        for(let radio of radiosEntrega) { if(radio.checked) entregaSeleccionada = radio.value; }
        
        let direccionF = document.getElementById("direccion-entrega").value.trim();
        let telefonoF = document.getElementById("telefono-entrega").value.trim();
        if(entregaSeleccionada === "Delivery" && (direccionF === "" || telefonoF === "")) {
            mostrarAlerta("Por favor, ingresa tu dirección y teléfono para el delivery.", "error"); return; 
        }
        
        document.getElementById('total-pago-confirmacion').innerText = totalCarrito - descuentoAplicado;
        
        let btnCanje = document.getElementById("btn-canjear-puntos");
        btnCanje.innerText = `🎁 ¿Usar ${confLealtad.puntosRequeridos} pts para ${confLealtad.valorDescuento} de descuento?`;
        
        if(usuariosRegistrados[usuarioActual].puntos < confLealtad.puntosRequeridos || (totalCarrito - descuentoAplicado) < confLealtad.valorDescuento) {
            btnCanje.disabled = true; btnCanje.style.backgroundColor = "#ccc";
        } else {
            btnCanje.disabled = false; btnCanje.style.backgroundColor = "#ffd700";
        }

        document.getElementById('paso-1-carrito').style.display = 'none';
        document.getElementById('paso-2-pago').style.display = 'block';
    } else mostrarAlerta("Tu cesta está vacía.", "error");
}

function canjearPuntos() {
    let user = usuariosRegistrados[usuarioActual];
    if (user.puntos >= confLealtad.puntosRequeridos) {
        if ((totalCarrito - descuentoAplicado) >= confLealtad.valorDescuento) {
            user.puntos -= confLealtad.puntosRequeridos;
            descuentoAplicado += confLealtad.valorDescuento;
            document.getElementById("total-pago-confirmacion").innerText = totalCarrito - descuentoAplicado;
            
            let btn = document.getElementById("btn-canjear-puntos");
            btn.innerText = `🎁 -$${descuentoAplicado} aplicado (Canjear más)`;
            
            actualizarPuntosEnPantalla();
            mostrarAlerta(`¡Puntos canjeados! Descuento actual: $${descuentoAplicado}`);
            
            if (user.puntos < confLealtad.puntosRequeridos || (totalCarrito - descuentoAplicado) < confLealtad.valorDescuento) {
                btn.disabled = true; btn.style.backgroundColor = "#ccc";
            }
        } else {
            mostrarAlerta(`El total no puede ser menor a $0.`, "error");
        }
    } else {
        mostrarAlerta(`No tienes suficientes puntos (${confLealtad.puntosRequeridos} pts).`, "error");
    }
}

function volverAlCarrito() {
    document.getElementById('paso-2-pago').style.display = 'none';
    document.getElementById('paso-1-carrito').style.display = 'block';
}

function confirmarPedidoEnLinea() {
    let metodos = document.getElementsByName("metodo-pago-cliente");
    let metodoSeleccionado = "Pago Móvil";
    for(let radio of metodos) { if(radio.checked) metodoSeleccionado = radio.value; }
    let radiosEntrega = document.getElementsByName("entrega");
    let entregaSeleccionada = "Delivery";
    for(let radio of radiosEntrega) { if(radio.checked) entregaSeleccionada = radio.value; }
    
    let direccionReal = entregaSeleccionada === "Delivery" ? document.getElementById("direccion-entrega").value.trim() : "Retiro en Barra";
    let telefonoReal = entregaSeleccionada === "Delivery" ? document.getElementById("telefono-entrega").value.trim() : "N/A";
    
    let itemsParaPedido = itemsCarrito.map(item => item.nombre);
    
    let pts = 0;
    if (descuentoAplicado === 0) {
        pts = (Math.floor(totalCarrito / 2) * 25);
        usuariosRegistrados[usuarioActual].puntos += pts;
    }

    let idPedido = "#" + String(numeroPedidoGlobal).padStart(3, '0');
    
    pedidosGlobales.push({
        id: idPedido, 
        cliente: usuarioActual, 
        items: itemsParaPedido, 
        total: totalCarrito - descuentoAplicado, 
        estado: "Pendiente en Caja", 
        pago: metodoSeleccionado,
        direccion: direccionReal,
        telefono: telefonoReal
    });
    numeroPedidoGlobal++;

    if (descuentoAplicado > 0) {
        mostrarAlerta(`¡Pedido ${idPedido} registrado!\n(Compra con descuento: no suma puntos)`);
    } else {
        mostrarAlerta(`¡Pedido ${idPedido} registrado!\n¡Ganaste ${pts} puntos!`);
    }
    
    document.getElementById("lista-carrito").innerHTML = "";
    itemsCarrito = []; totalCarrito = 0; descuentoAplicado = 0;
    document.getElementById("total-carrito").innerText = "0";
    document.getElementById("cantidad-items").innerText = "0";
    document.getElementById("direccion-entrega").value = "";
    document.getElementById("telefono-entrega").value = "";
    document.getElementById("msj-vacio").style.display = "block"; 
    
    volverAlCarrito();
    actualizarPuntosEnPantalla();
    actualizarHistorialCliente();
}

function actualizarHistorialCliente() {
    let lista = document.getElementById("lista-historial-cliente");
    if(!lista) return;
    lista.innerHTML = "";
    let misPedidos = pedidosGlobales.filter(p => p.cliente === usuarioActual);
    if(misPedidos.length === 0) lista.innerHTML = "<li>No has realizado compras aún.</li>";
    else {
        misPedidos.forEach(p => {
            lista.innerHTML += `<li><b>${p.id}</b> - Total: $${p.total} - Estado: <span style="color:#ff8c00;">[${p.estado}]</span></li>`;
        });
    }
}

function simularResena() {
    let t = document.getElementById("resena-texto").value;
    let e = document.getElementById("resena-estrellas").value;
    if(t) {
        resenasGlobales.push({ cliente: usuarioActual, texto: t, calif: e });
        mostrarAlerta("¡Reseña publicada!"); 
        document.getElementById("resena-texto").value = "";
    } else mostrarAlerta("Escribe un comentario.", "error");
}

function simularReclamo() {
    let i = document.getElementById("reclamo-id").value;
    let d = document.getElementById("reclamo-desc").value;
    if(i && d) {
        reclamosGlobales.push({ cliente: usuarioActual, recibo: i, problema: d });
        mostrarAlerta("Reclamo enviado a administración."); 
        document.getElementById("reclamo-id").value = ""; document.getElementById("reclamo-desc").value = "";
    } else mostrarAlerta("Llena todos los campos.", "error");
}

let totalCaja = 0;
let itemsCaja = [];

function calcularVuelto() {
    let recibido = parseFloat(document.getElementById("efectivo-recibido").value);
    let cambio = 0;
    if(!isNaN(recibido) && recibido > totalCaja) cambio = recibido - totalCaja;
    document.getElementById("vuelto-caja").innerText = cambio;
}

function renderizarPOSCaja() {
    let contenedor = document.getElementById("contenedor-caja-productos");
    if(!contenedor) return;
    contenedor.innerHTML = "";
    catalogoCentral.forEach(prod => {
        let botonHTML = `<button onclick="agregarACaja('${prod.nombre}')">Agregar</button>`;
        contenedor.innerHTML += `<div class="producto-card" style="width: 170px; padding: 15px;"><h3 style="color: #333; font-size: 15px;">${prod.nombre}</h3><h2 style="color: #ff8c00; margin: 10px 0; font-size: 18px;">$${prod.precio}</h2>${botonHTML}</div>`;
    });
}

function agregarACaja(nombre) {
    let producto = catalogoCentral.find(p => p.nombre === nombre);
    if(producto) {
        renderizarCatalogo(); renderizarPOSCaja();  
        let lista = document.getElementById("lista-carrito-caja");
        let li = document.createElement("li");
        let indice = itemsCaja.length;
        li.id = `item-caja-${indice}`;
        li.innerHTML = `<span>🧾 ${producto.nombre} - ${producto.precio}</span> <button onclick="eliminarDeCaja(${indice}, ${producto.precio})" style="background-color: #d32f2f; color: white; border: none; padding: 3px 8px; border-radius: 4px; cursor: pointer; font-size: 12px; margin-left: 10px;" title="Eliminar">❌</button>`;
        lista.appendChild(li);
        itemsCaja.push({nombre: producto.nombre, precio: producto.precio, indice: indice});
        totalCaja += producto.precio;
        document.getElementById("total-carrito-caja").innerText = totalCaja;
        reindexarCaja();
        calcularVuelto(); 
    }
}

function reindexarCaja() {
    let lista = document.getElementById("lista-carrito-caja");
    let items = lista.getElementsByTagName("li");
    for(let i = 0; i < items.length; i++){
        let producto = catalogoCentral.find(p => items[i].innerHTML.includes(p.nombre));
        if(producto){
            let btn = items[i].querySelector("button");
            if(btn){
                btn.setAttribute("onclick", `eliminarDeCaja(${i}, ${producto.precio})`);
            }
            items[i].id = `item-caja-${i}`;
        }
    }
}

function eliminarDeCaja(indice, precio) {
    let lista = document.getElementById("lista-carrito-caja");
    let items = lista.getElementsByTagName("li");
    if(items[indice]){
        items[indice].remove();
        itemsCaja.splice(indice, 1);
        totalCaja -= precio;
        document.getElementById("total-carrito-caja").innerText = totalCaja;
        reindexarCaja();
        calcularVuelto();
    }
}

function procesarCobroCaja() {
    if (totalCaja > 0) {
        let idPedido = "#" + String(numeroPedidoGlobal).padStart(3, '0');
        let metodos = document.getElementsByName("pago-caja");
        let metodoPago = "Efectivo";
        for(let radio of metodos) { if(radio.checked) metodoPago = radio.value; }
        let itemsParaPedido = itemsCaja.map(item => item.nombre);
        pedidosGlobales.push({ id: idPedido, cliente: "Presencial", items: itemsParaPedido, total: totalCaja, estado: "En Cocina", pago: metodoPago, direccion: "Retiro en Barra", telefono: "N/A" });
        numeroPedidoGlobal++;
        
        mostrarAlerta("Recibo Emitido ¡Gracias por su compra!"); 
        
        document.getElementById("lista-carrito-caja").innerHTML = "";
        itemsCaja = []; totalCaja = 0;
        document.getElementById("total-carrito-caja").innerText = "0";
        document.getElementById("efectivo-recibido").value = "";
        document.getElementById("vuelto-caja").innerText = "0";
        actualizarPantallaCocina(); actualizarPantallaCaja(); 
    } else mostrarAlerta("No hay productos en el ticket.", "error");
}

function actualizarPantallaCaja() {
    let lista = document.getElementById("lista-pedidos-caja");
    if(!lista) return;
    lista.innerHTML = "";
    if(pedidosGlobales.length === 0) {
        lista.innerHTML = "<li>No hay pedidos registrados.</li>";
    } else {
        pedidosGlobales.forEach(p => {
            let botonHTML = "";
            if (p.estado === "Pendiente en Caja") botonHTML = `<button style="width:auto; padding:5px 10px; font-size:12px; margin-top:5px; background-color:#ff8c00;" onclick="verificarPagoCaja('${p.id}')">✔ Verificar Pago</button>`;
            else if (p.estado === "Listo para Entrega" && p.direccion === "Retiro en Barra") botonHTML = `<button style="width:auto; padding:5px 10px; font-size:12px; margin-top:5px; background-color:#4CAF50;" onclick="simularValidarReciboCaja('${p.id}')">Entregar en Barra</button>`;
            else if (p.estado === "Entregado") botonHTML = `<span style="color: green; font-weight:bold; display:block; margin-top:5px;">✔ Entregado</span>`;
            else botonHTML = `<span style="color: #777; font-weight:bold; display:block; margin-top:5px;">⏳ ${p.estado}</span>`;
            
            lista.innerHTML += `<li style="border-bottom: 1px solid #ffcc80; padding: 10px 0;"><b>${p.id}</b> | Cliente: ${p.cliente} <br>Total: <b>$${p.total}</b> | Pago: <b>${p.pago}</b> <br>Estado: <span style="color:#ff8c00;">[${p.estado}]</span><br>${botonHTML}</li>`;
        });
    }
}

function buscarReciboCaja() {
    let buscar = document.getElementById("buscador-recibo-caja").value.trim();
    let pedido = pedidosGlobales.find(p => p.id === buscar);
    let res = document.getElementById("resultado-recibo-caja");
    if (pedido) res.innerHTML = `<span style="color:green;">✔ Recibo Válido:</span> ${pedido.cliente} - $${pedido.total} (${pedido.estado})`;
    else res.innerHTML = `<span style="color:red;">✖ Recibo no encontrado.</span>`;
}

function verificarPagoCaja(id) {
    let pedido = pedidosGlobales.find(p => p.id === id); 
    if(pedido) {
        pedido.estado = "En Cocina"; 
        mostrarAlerta("Pago verificado. Enviado a cocina.");
        actualizarPantallaCaja(); actualizarPantallaCocina();
    }
}

function simularValidarReciboCaja(id) {
    let pedido = pedidosGlobales.find(p => p.id === id);
    if(pedido) {
        pedido.estado = "Entregado";
        mostrarAlerta("Recibo verificado. Entregando pedido.");
        actualizarPantallaCaja(); actualizarPantallaCocina(); actualizarPantallaReparto();
    }
}

function simularAgregarMenu() {
    let nombre = document.getElementById("adminNombreProd").value.trim();
    let precio = parseFloat(document.getElementById("adminPrecioProd").value);
    let inputArchivo = document.getElementById("adminImagenFile");
    let inputUrl = document.getElementById("adminUrlProd").value.trim();

    if (!nombre || isNaN(precio)) {
        mostrarAlerta("Llena el nombre y el precio correctamente.", "error");
        return;
    }

    if (inputArchivo.files.length > 0) {
        let archivo = inputArchivo.files[0];
        let lector = new FileReader(); 
        
        lector.onload = function(e) {
            let urlBase64 = e.target.result; 
            catalogoCentral.push({ nombre: nombre, precio: precio, imagen: urlBase64 });
            finalizarAgregarMenu();
        };
        lector.readAsDataURL(archivo);
    } 
    else if (inputUrl !== "") {
        catalogoCentral.push({ nombre: nombre, precio: precio, imagen: inputUrl });
        finalizarAgregarMenu();
    } else {
        mostrarAlerta("Debes subir una foto o escribir su URL.", "error");
    }
}

function finalizarAgregarMenu() {
    mostrarAlerta("Producto agregado al menú.");
    document.getElementById("adminNombreProd").value = ""; 
    document.getElementById("adminPrecioProd").value = ""; 
    document.getElementById("adminUrlProd").value = "";
    document.getElementById("adminImagenFile").value = "";
    renderizarCatalogo();
}

function abrirEditorMenu() {
    document.getElementById("modal-editor-menu").style.display = "flex";
    renderizarEditorMenu();
}

function cerrarEditorMenu() {
    document.getElementById("modal-editor-menu").style.display = "none";
}

function renderizarEditorMenu() {
    let container = document.getElementById("lista-editor-menu");
    container.innerHTML = "";
    if (catalogoCentral.length === 0) {
        container.innerHTML = "<p>El menú está vacío.</p>";
        return;
    }
    catalogoCentral.forEach((prod, i) => {
        container.innerHTML += `
        <div style="display: flex; gap: 10px; align-items: center; background-color: #fffaf0; padding: 10px; border-radius: 8px; border: 1px solid #ffcc80; flex-wrap: wrap;">
            <div style="flex: 2; min-width: 150px;">
                <label style="font-size: 11px; color: #777; font-weight: bold;">Nombre:</label>
                <input type="text" id="edit-nombre-${i}" value="${prod.nombre}" style="margin: 0; padding: 8px;">
            </div>
            <div style="flex: 1; min-width: 80px;">
                <label style="font-size: 11px; color: #777; font-weight: bold;">Precio ($):</label>
                <input type="number" id="edit-precio-${i}" value="${prod.precio}" style="margin: 0; padding: 8px;">
            </div>
            <div style="display: flex; gap: 5px; align-items: flex-end; padding-top: 15px;">
                <button onclick="guardarEdicionProducto(${i})" style="width: auto; margin: 0; padding: 8px 12px; background-color: #4CAF50;" title="Guardar">💾</button>
                <button onclick="eliminarProducto(${i})" style="width: auto; margin: 0; padding: 8px 12px; background-color: #d32f2f;" title="Eliminar">🗑️</button>
            </div>
        </div>`;
    });
}

function guardarEdicionProducto(i) {
    let nuevoNombre = document.getElementById(`edit-nombre-${i}`).value.trim();
    let nuevoPrecio = parseFloat(document.getElementById(`edit-precio-${i}`).value);

    if (nuevoNombre && !isNaN(nuevoPrecio)) {
        catalogoCentral[i].nombre = nuevoNombre;
        catalogoCentral[i].precio = nuevoPrecio;
        mostrarAlerta("Producto actualizado exitosamente.");
        renderizarCatalogo();
    } else {
        mostrarAlerta("Valores inválidos.", "error");
    }
}

function eliminarProducto(i) {
    if(confirm("¿Estás seguro de eliminar este producto?")) {
        catalogoCentral.splice(i, 1);
        mostrarAlerta("Producto eliminado.");
        renderizarEditorMenu();
        renderizarCatalogo();
    }
}

function configurarLealtad() {
    let pts = parseInt(document.getElementById("adminPuntosRequeridos").value);
    let val = parseFloat(document.getElementById("adminValorDescuento").value);
    if (!isNaN(pts) && !isNaN(val)) {
        confLealtad.puntosRequeridos = pts;
        confLealtad.valorDescuento = val;
        mostrarAlerta(`Lealtad actualizada: ${pts} pts = $${val}`);
    } else mostrarAlerta("Ingresa valores válidos.", "error");
}

function actualizarPanelAdmin() {
    let lPagos = document.getElementById("lista-pagos-admin"); 
    lPagos.innerHTML = "";
    let sumaTotal = 0; 
    if(pedidosGlobales.length === 0) lPagos.innerHTML = "<li>Sin ventas registradas.</li>";
    else {
        pedidosGlobales.forEach(p => {
            let colorEstado = (p.estado === "Entregado") ? "green" : "#ff8c00";
            lPagos.innerHTML += `<li style="margin-bottom: 8px; border-bottom: 1px dashed #ccc; padding-bottom: 5px;"><b>${p.id}</b> | ${p.cliente} | <b>$${p.total}</b> <i>(${p.pago})</i><br>Estado: <span style="color:${colorEstado}; font-weight:bold;">[${p.estado}]</span></li>`;
            if(p.estado !== "Pendiente en Caja") sumaTotal += parseFloat(p.total); 
        });
    }
    let displayGanancias = document.getElementById("total-ganancias-admin");
    if(displayGanancias) displayGanancias.innerText = sumaTotal;

    let lResenas = document.getElementById("lista-resenas-admin"); lResenas.innerHTML = "";
    resenasGlobales.length === 0 ? lResenas.innerHTML = "<li>Sin reseñas.</li>" : resenasGlobales.forEach((r, i) => lResenas.innerHTML += `<li style="margin-bottom:10px;"><b>${r.cliente}</b> (${r.calif}⭐): "${r.texto}" <br><button style="width:auto; padding:5px; background:red; font-size:12px;" onclick="eliminarResena(${i})">Eliminar</button></li>`);

    let lReclamos = document.getElementById("lista-reclamos-admin"); lReclamos.innerHTML = "";
    reclamosGlobales.length === 0 ? lReclamos.innerHTML = "<li>Sin reclamos.</li>" : reclamosGlobales.forEach((r, i) => lReclamos.innerHTML += `<li style="margin-bottom:10px;"><b>Recibo ${r.recibo}:</b> "${r.problema}" <br><button style="width:auto; padding:5px; background:green; font-size:12px;" onclick="resolverReclamo(${i})">Resolver</button></li>`);

    let lUsuarios = document.getElementById("lista-usuarios-admin"); lUsuarios.innerHTML = "";
    for (let u in usuariosRegistrados) {
        lUsuarios.innerHTML += `<li style="margin-bottom:5px;"><b>${u}</b> - Rol: ${usuariosRegistrados[u].rol} - Puntos: ${usuariosRegistrados[u].puntos || 0}</li>`;
    }
}

function eliminarResena(i) { resenasGlobales.splice(i, 1); actualizarPanelAdmin(); }
function resolverReclamo(i) { reclamosGlobales.splice(i, 1); mostrarAlerta("Reclamo resuelto."); actualizarPanelAdmin(); }

function actualizarPantallaCocina() {
    let grid = document.getElementById("grid-cocina"); 
    grid.innerHTML = "";
    let p = pedidosGlobales.filter(x => x.estado === "En Cocina" || x.estado === "En Preparación");
    if(p.length === 0) grid.innerHTML = "<p>No hay órdenes.</p>";
    else {
        p.forEach(x => {
            let listaItems = "<ul style='text-align: left; margin: 10px 0; font-size: 14px; color: #555;'>";
            x.items.forEach(item => { listaItems += `<li>• ${item}</li>`; });
            listaItems += "</ul>";
            
            let btn = x.estado === "En Cocina" 
                ? `<button style="background-color:#ff8c00;" onclick="cambiarEstadoCocina('${x.id}', 'En Preparación')">Comenzar a Preparar</button>` 
                : `<button onclick="cambiarEstadoCocina('${x.id}', 'Listo para Entrega')">Marcar LISTO</button>`;
            
            grid.innerHTML += `<div class="tarjeta-limpia" style="width:300px; border-left:5px solid #ff4444;"><h3>Ticket ${x.id}</h3><p style="color:#ff8c00; font-weight:bold;">${x.estado}</p>${listaItems}${btn}</div>`;
        });
    }
}

function cambiarEstadoCocina(id, nuevoEstado) { 
    pedidosGlobales.find(p => p.id === id).estado = nuevoEstado; 
    actualizarPantallaCocina(); actualizarPantallaCaja(); actualizarPantallaReparto();
}

function actualizarPantallaReparto() {
    let grid = document.getElementById("grid-reparto"); 
    grid.innerHTML = "";
    let l = pedidosGlobales.filter(x => (x.estado === "Listo para Entrega" || x.estado === "En Camino") && x.direccion !== "Retiro en Barra");
    if(l.length === 0) grid.innerHTML = "<p>No hay entregas pendientes.</p>";
    else {
        l.forEach(x => {
            let listaItems = "<ul style='text-align: left; margin: 10px 0; font-size: 14px; color: #555;'>";
            x.items.forEach(item => { listaItems += `<li>• ${item}</li>`; });
            listaItems += "</ul>";

            let btn = x.estado === "Listo para Entrega" 
                ? `<button style="background-color:#ff8c00;" onclick="cambiarEstadoReparto('${x.id}', 'En Camino')">Aceptar Pedido</button>` 
                : `<button onclick="cambiarEstadoReparto('${x.id}', 'Entregado')">Confirmar Entrega</button>`;

            grid.innerHTML += `<div class="tarjeta-limpia" style="width:300px; border-left:5px solid #00C851;"><h3>Entrega ${x.id}</h3><p style="color:#ff8c00; font-weight:bold;">${x.estado}</p><p style="font-size: 13px; color: #ff8c00; font-weight: bold; text-align: left; margin: 10px 0;">📍 Destino: ${x.direccion}</p><p style="font-size: 13px; color: #4CAF50; font-weight: bold; text-align: left; margin: 10px 0 5px 0;">📞 Tel: ${x.telefono}</p><p style="font-size: 12px; color: #777; text-align: left;">Cliente: ${x.cliente}</p>${listaItems}${btn}</div>`;
        });
    }
}

function cambiarEstadoReparto(id, nuevoEstado) { 
    pedidosGlobales.find(p => p.id === id).estado = nuevoEstado; 
    actualizarPantallaReparto(); actualizarPantallaCaja(); 
}

function toggleChatbot() {
    let chat = document.getElementById("ventana-chatbot");
    if (chat.style.display === "none") chat.style.display = "flex";
    else chat.style.display = "none";
}

function hacerPregunta(preguntaTexto, respuestaBot) {
    let cuerpoChat = document.getElementById("cuerpo-chat");
    let burbujaUsuario = document.createElement("div");
    burbujaUsuario.style.cssText = "background-color: #ff8c00; color: white; padding: 10px; border-radius: 15px 15px 0px 15px; font-size: 13px; max-width: 85%; align-self: flex-end; animation: aparecerBurbuja 0.3s ease-out;";
    burbujaUsuario.innerText = preguntaTexto;
    cuerpoChat.appendChild(burbujaUsuario);
    cuerpoChat.scrollTop = cuerpoChat.scrollHeight;

    setTimeout(() => {
        let burbujaBot = document.createElement("div");
        burbujaBot.style.cssText = "background-color: #e0e0e0; color: #333; padding: 10px; border-radius: 15px 15px 15px 0px; font-size: 13px; max-width: 85%; align-self: flex-start; animation: aparecerBurbuja 0.3s ease-out;";
        burbujaBot.innerText = respuestaBot;
        cuerpoChat.appendChild(burbujaBot);
        cuerpoChat.scrollTop = cuerpoChat.scrollHeight;
    }, 500);
}

renderizarCatalogo();