/**
 * Geovisor Main Script
 * Handles UI interactions, map logic, and data processing.
 */

document.addEventListener('DOMContentLoaded', function () {
    initTooltips();
    initEventListeners();
});

window.addEventListener('load', function () {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500); // Wait for transition
        }, 1000); // Minimum show time
    }
});

// --- UI Functions ---

function toggleSection(header) {
    header.classList.toggle('collapsed');
    const content = header.nextElementSibling;
    content.classList.toggle('collapsed');

    // Rotate icon
    const icon = header.querySelector('.section-toggle');
    if (icon) {
        // Handled by CSS rotation
    }
}

function initEventListeners() {
    // Tool buttons with data-url
    document.querySelectorAll('.tool-button[data-url]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const url = btn.getAttribute('data-url');
            if (url) abrirVentanaExterna(url, btn.textContent.trim());
        });
    });

    // File input change
    const inputArchivo = document.getElementById('inputArchivo');
    if (inputArchivo) {
        inputArchivo.addEventListener('change', handleFileSelect);
    }
}

function initTooltips() {
    // Placeholder for tooltip initialization if needed
}

// --- Popup & Window Functions ---

function abrirVentanaExterna(url, titulo = "Externo") {
    const ancho = 1000;
    const alto = 700;
    const izquierda = (window.screen.width / 2) - (ancho / 2);
    const arriba = (window.screen.height / 2) - (alto / 2);
    window.open(url, titulo,
        `width=${ancho},height=${alto},top=${arriba},left=${izquierda},resizable=yes,scrollbars=yes`);
}

function mostrarLeyenda(src) {
    const contenedor = document.getElementById('imagen-leyenda');
    if (contenedor) {
        contenedor.innerHTML = `<img src="${src}" alt="Leyenda" class="img-fluid rounded shadow-lg cursor-pointer hover-zoom" style="display: block; margin: 0 auto;" onclick="abrirImagenEmergente('${src}')">`;
    }
}

function mostrarImagen(src) {
    const contenedor = document.getElementById('imagen-estadistica');
    if (contenedor) {
        contenedor.innerHTML = `<img src="${src}" alt="Estadística" class="img-fluid rounded shadow-lg cursor-pointer hover-zoom" style="display: block; margin: 0 auto;" onclick="abrirImagenEmergente('${src}')">`;
    }
}

function abrirMapaTematico(src) {
    abrirVentanaExterna(src, 'Mapa Temático');
}

function abrirImagenEmergente(src) {
    const img = new Image();
    img.onload = function () {
        const ancho = Math.min(img.width + 40, window.screen.width * 0.9);
        const alto = Math.min(img.height + 40, window.screen.height * 0.9);
        const izquierda = (window.screen.width / 2) - (ancho / 2);
        const arriba = (window.screen.height / 2) - (alto / 2);
        window.open(src, 'Vista Previa', `width=${ancho},height=${alto},top=${arriba},left=${izquierda},resizable=yes,scrollbars=yes`);
    };
    img.src = src;
}

// --- Data Loading & Export Functions ---

function cargarDatos() {
    const modal = document.getElementById('modalCargaDatos');
    if (modal) modal.style.display = 'block';
}

function cerrarModalCarga() {
    const modal = document.getElementById('modalCargaDatos');
    if (modal) modal.style.display = 'none';

    document.getElementById('cargaArchivoDiv').style.display = 'none';
    document.getElementById('pegarCodigoDiv').style.display = 'none';

    const input = document.getElementById('inputArchivo');
    if (input) input.value = "";

    const textarea = document.getElementById('codigoPegar');
    if (textarea) textarea.value = "";
}

function seleccionarArchivo() {
    document.getElementById('cargaArchivoDiv').style.display = 'block';
    document.getElementById('pegarCodigoDiv').style.display = 'none';
    document.getElementById('inputArchivo').click();
}

function enviarGeoJSONAlIframe(datos, nombre, formato) {
    const iframe = document.querySelector('#map iframe');
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage({
            tipo: 'archivo-cargado',
            datos: datos,
            nombre: nombre,
            formato: formato
        }, '*');
    } else {
        alert('No se pudo encontrar el mapa.');
    }
}

function handleFileSelect(e) {
    console.log("File selected:", e.target.files[0]);
    const file = e.target.files[0];
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();

    if (ext === 'kmz' || ext === 'zip') {
        const reader = new FileReader();
        reader.onload = (evt) => {
            const base64Data = evt.target.result.split(',')[1];
            enviarGeoJSONAlIframe(base64Data, file.name, ext);
            cerrarModalCarga();
        };
        reader.readAsDataURL(file);
    } else {
        const reader = new FileReader();
        reader.onload = (evt) => {
            const content = evt.target.result;
            try {
                let geojson;
                let format = 'geojson'; // Default
                if (ext === 'wkt') {
                    geojson = convertirWKTaGeoJSON(content);
                    format = 'geojson'; // Converted to GeoJSON
                } else if (ext === 'csv') {
                    alert('Carga de CSV no implementada aún.');
                    return;
                } else {
                    geojson = JSON.parse(content);
                }
                console.log("GeoJSON parsed:", geojson);
                enviarGeoJSONAlIframe(geojson, file.name, format);
                cerrarModalCarga();
            } catch (err) {
                alert('Error al procesar el archivo: ' + err.message);
            }
        };
        reader.readAsText(file);
    }
}

function procesarCodigoPegar() {
    const codigo = document.getElementById('codigoPegar').value.trim();
    if (!codigo) {
        alert('Por favor ingrese código GeoJSON o WKT válido.');
        return;
    }
    try {
        const geojson = codigo.startsWith('{') ? JSON.parse(codigo) : convertirWKTaGeoJSON(codigo);
        enviarGeoJSONAlIframe(geojson, 'Código pegado', 'geojson');
        cerrarModalCarga();
    } catch (e) {
        alert('Error al procesar el código. Verifique el formato.');
    }
}

function convertirWKTaGeoJSON(wkt) {
    if (wkt.startsWith('POLYGON')) {
        const coordsText = wkt.match(/\(\((.*)\)\)/)[1];
        const coords = coordsText.split(',').map(p => {
            // Split by one or more spaces
            const xy = p.trim().split(/\s+/);
            return [parseFloat(xy[0]), parseFloat(xy[1])];
        });
        return {
            type: "FeatureCollection",
            features: [{
                type: "Feature",
                geometry: {
                    type: "Polygon",
                    coordinates: [coords]
                },
                properties: {}
            }]
        };
    }
    throw new Error('Solo se soporta WKT POLYGON en esta versión.');
}

// --- Swipe Functionality ---

let swipeActivo = false;

function activarSwipe() {
    const iframe = document.querySelector('#map iframe');
    if (!iframe || !iframe.contentWindow) return;

    if (!swipeActivo) {
        // Enable
        iframe.contentWindow.enableSwipe();
        swipeActivo = true;
    } else {
        // Disable
        iframe.contentWindow.disableSwipe();
        swipeActivo = false;
    }
}

function initSidebarToggle() {
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.sidebar');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-active');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 &&
                sidebar.classList.contains('mobile-active') &&
                !sidebar.contains(e.target) &&
                !toggleBtn.contains(e.target)) {
                sidebar.classList.remove('mobile-active');
            }
        });
    }
}

// Call inside DOMContentLoaded existing listener or add new one
document.addEventListener('DOMContentLoaded', function () {
    initSidebarToggle();
});


// --- Manual JSON Functions ---

function mostrarModalJson() {
    const modal = document.getElementById('modalJson');
    if (modal) {
        modal.style.display = 'block';
        document.getElementById('inputJson').focus();
    }
}

function cerrarModalJson() {
    const modal = document.getElementById('modalJson');
    if (modal) {
        modal.style.display = 'none';
        document.getElementById('inputJson').value = ''; // Clear input
    }
}

function procesarJsonManual() {
    const input = document.getElementById('inputJson');
    const jsonStr = input.value.trim();

    if (!jsonStr) {
        alert("Por favor, pegue un código GeoJSON válido.");
        return;
    }

    try {
        const geojson = JSON.parse(jsonStr);

        // Send to iframe
        const iframe = document.querySelector('#map iframe');
        if (iframe && iframe.contentWindow && iframe.contentWindow.addGeoJSONLayer) {
            iframe.contentWindow.addGeoJSONLayer(geojson);
            cerrarModalJson();
            alert("Capa GeoJSON cargada exitosamente.");
        } else {
            alert("Error: No se puede comunicar con el mapa. Intente recargar la página.");
        }
    } catch (e) {
        console.error("Invalid JSON:", e);
        alert("Error de sintaxis JSON: " + e.message);
    }
}

// --- Print Function ---

function imprimirMapa() {
    const iframe = document.querySelector('#map iframe');
    if (iframe && iframe.contentWindow) {
        // Focus the iframe to ensure print dialog targets it
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
    } else {
        alert("No se puede localizar el mapa para imprimir.");
    }
}


// --- Export Functions ---

function exportarDatos() {
    const modal = document.getElementById('modalExportar');
    if (modal) {
        modal.style.display = 'block';
    }
}

function cerrarModalExportar() {
    const modal = document.getElementById('modalExportar');
    if (modal) {
        modal.style.display = 'none';
    }
}

function exportarPDFSeleccionado() {
    const select = document.getElementById('selectMapas');
    const valor = select.value;
    let url = '';

    // Map values to PDF URLs
    switch (valor) {
        case 'ZEE':
            url = 'mapas_tematicos/ZEE.pdf'; // Corrected from UEE.pdf
            break;
        case 'SAVI':
            url = 'mapas_tematicos/savi.pdf'; // Lowercase match
            break;
        case 'NDMI':
            url = 'mapas_tematicos/ndmi.pdf'; // Lowercase match
            break;
        default:
            alert("Opción no válida.");
            return;
    }

    if (url) {
        window.open(url, '_blank');
        cerrarModalExportar();
    }
}

// --- Import Helper Functions ---

function mostrarPegarCodigo() {
    document.getElementById('cargaArchivoDiv').style.display = 'none';
    document.getElementById('pegarCodigoDiv').style.display = 'block';
}


// --- Welcome Modal Logic ---

document.addEventListener("DOMContentLoaded", function () {
    // 1. Show Loader initially
    var loader = document.getElementById("loader");
    var modal = document.getElementById("modalBienvenida");

    // Ensure loader is visible
    if (loader) {
        loader.style.display = "flex";

        // 2. Hide Loader after delay and then show Welcome Modal
        setTimeout(function () {
            loader.style.opacity = "0"; // Fade out
            setTimeout(function () {
                loader.style.display = "none";

                // 3. Show Welcome Modal
                if (modal) {
                    modal.style.display = "flex";
                }
            }, 500); // Wait for fade out
        }, 3000); // Show loader for 3 seconds (adjustable)
    } else {
        // If no loader, show modal immediately
        if (modal) {
            modal.style.display = "flex";
        }
    }
});

function cerrarBienvenida() {
    var modal = document.getElementById("modalBienvenida");
    if (modal) {
        modal.style.opacity = "0"; // Fade out effect
        setTimeout(function () {
            modal.style.display = "none";
        }, 500); // Wait for transition
    }
}
