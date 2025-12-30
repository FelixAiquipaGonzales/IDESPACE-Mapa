
// Swipe Logic
var swipeControl = null;
var swipeLayer = null;

function initSwipe() {
    // Create the slider element (but keep it hidden initially)
    var swipeInput = document.createElement('input');
    swipeInput.type = 'range';
    swipeInput.id = 'swipe';
    swipeInput.min = '0';
    swipeInput.max = '100';
    swipeInput.value = '50';
    swipeInput.style.position = 'absolute';
    swipeInput.style.top = '50%';
    swipeInput.style.left = '0';
    swipeInput.style.width = '100%';
    swipeInput.style.zIndex = '1000';
    swipeInput.style.display = 'none'; // Hidden by default

    // Add custom styling for the slider and controls
    var style = document.createElement('style');
    style.innerHTML = `
        #swipe {
            -webkit-appearance: none;
            width: 100%;
            height: 0;
            outline: none;
            background: transparent;
            cursor: pointer;
            margin: 0;
            pointer-events: none;
        }
        #swipe::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 4px;
            height: 100vh;
            background: #2c3e50;
            cursor: ew-resize;
            pointer-events: auto;
            box-shadow: 0 0 5px rgba(0,0,0,0.5);
        }
        #swipe::-moz-range-thumb {
            width: 4px;
            height: 100vh;
            background: #2c3e50;
            cursor: ew-resize;
            pointer-events: auto;
            border: none;
            box-shadow: 0 0 5px rgba(0,0,0,0.5);
        }
        
        /* Swipe Button Style */
        .swipe-control {
            top: 140px; /* Adjusted to align below Zoom and Measure */
            left: 8px;
            position: absolute;
        }
        .home-control button {
            display: block;
            margin: 1px;
            padding: 0;
            color: #444;
            font-size: 1.14em;
            text-decoration: none;
            text-align: center;
            height: 1.375em;
            width: 1.375em;
            line-height: .4em;
            background-color: rgba(255,255,255,.4);
            border: none;
            border-radius: 2px;
            cursor: pointer;
        }
        .home-control button:hover {
            background-color: rgba(255,255,255,.7);
        }
        .swipe-button {
            display: block;
            margin: 1px;
            padding: 0;
            color: #444;
            font-size: 1.14em;
            text-decoration: none;
            text-align: center;
            height: 1.375em;
            width: 1.375em;
            line-height: .4em;
            background-color: rgba(255,255,255,.4);
            border: none;
            border-radius: 2px;
            cursor: pointer;
        }
        .swipe-button:hover {
            background-color: rgba(255,255,255,.7);
        }
        
        /* Legend Control Style */
        .legend-control {
            bottom: 30px;
            right: 10px;
            position: absolute;
            background: rgba(255,255,255,0.9);
            padding: 5px;
            border-radius: 5px;
            box-shadow: 0 0 10px rgba(0,0,0,0.2);
            max-width: 200px;
            max-height: 200px;
            overflow: auto;
        }
        
        /* Minimap tweaks */
        .ol-overviewmap {
            left: 0.5em;
            bottom: 0.5em;
        }
        
        /* Minimap View Rectangle (The Box) */
        .ol-overviewmap-box {
            border: 2px solid #eb3b5a; /* Red border to be distinct */
            background: rgba(255,0,0,0.1); /* Slight fill */
            cursor: move;
        }

        /* Mouse Position (Coordinate Bar) Style */
        .ol-mouse-position {
            top: auto !important;
            bottom: 15px !important;
            left: 50% !important;
            right: auto !important;
            transform: translateX(-50%);
            position: absolute;
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid #999;
            border-radius: 4px;
            padding: 4px 8px;
            font-family: monospace;
            font-size: 12px;
            color: #333;
            box-shadow: 0 0 4px rgba(0,0,0,0.2);
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(swipeInput);
    swipeControl = swipeInput;

    swipeControl.addEventListener('input', function () {
        map.render();
    });
}

function enableSwipe() {
    if (!swipeControl) initSwipe();

    // Check for raster layer FIRST
    var layers = map.getLayers().getArray();
    swipeLayer = null;

    // Iterate backwards to find top-most visible layer that isn't a vector layer
    // Adjust logic based on your specific layer setup
    // Assuming 0-1 are base, 2-5 are rasters, 6-8 are vectors
    for (var i = 5; i >= 2; i--) {
        if (layers[i].getVisible()) {
            swipeLayer = layers[i];
            break;
        }
    }

    if (swipeLayer) {
        swipeLayer.on('prerender', prerenderHandler);
        swipeLayer.on('postrender', postrenderHandler);

        // Show control ONLY if layer is found
        swipeControl.style.display = 'block';
        map.render();
        console.log("Swipe attached to layer: " + swipeLayer.get('title'));
    } else {
        console.warn("No suitable raster layer found for swipe.");
        alert("Por favor, active una capa raster (ej. Zonas idóneas, Rutas) para habilitar la herramienta Swipe.");
        swipeControl.style.display = 'none';
    }
}

function disableSwipe() {
    if (swipeLayer) {
        swipeLayer.un('prerender', prerenderHandler);
        swipeLayer.un('postrender', postrenderHandler);
        swipeLayer = null;
    }
    if (swipeControl) {
        swipeControl.style.display = 'none';
        swipeControl.value = 50;
    }
    map.render();
}

function prerenderHandler(event) {
    var ctx = event.context;
    var width = ctx.canvas.width * (swipeControl.value / 100);

    ctx.save();
    ctx.beginPath();
    ctx.rect(width, 0, ctx.canvas.width - width, ctx.canvas.height);
    ctx.clip();
}

function postrenderHandler(event) {
    var ctx = event.context;
    ctx.restore();
}

// --- General Map Helper Functions ---

/**
 * Adds a GeoJSON layer to the map from a JSON object.
 * Exposed to parent window.
 */
function addGeoJSONLayer(geojson) {
    if (!map) {
        alert("Error: El objeto 'map' no está inicializado.");
        return;
    }

    // Define UTM Zones for Peru (17S, 18S, 19S) using Proj4js
    if (typeof proj4 !== 'undefined') {
        proj4.defs("EPSG:32717", "+proj=utm +zone=17 +south +datum=WGS84 +units=m +no_defs");
        proj4.defs("EPSG:32718", "+proj=utm +zone=18 +south +datum=WGS84 +units=m +no_defs");
        proj4.defs("EPSG:32719", "+proj=utm +zone=19 +south +datum=WGS84 +units=m +no_defs");
        // Register doesn't hurt if using newer OL, but for older it relies on global proj4
        if (ol.proj.proj4 && ol.proj.proj4.register) {
            ol.proj.proj4.register(proj4);
        }
    }

    try {
        var format = new ol.format.GeoJSON();
        var dataProj = 'EPSG:4326'; // Default WGS84

        // 1. Heuristic Detection: Check coordinates
        // We parse the object raw to check values before letting OL parse it against a projection
        var isUTM = false;
        if (geojson.features && geojson.features.length > 0) {
            var geometry = geojson.features[0].geometry;
            if (geometry && geometry.coordinates) {
                // Flatten deep arrays to find first number
                var flat = geometry.coordinates.flat(Infinity);
                if (flat.length > 0 && Math.abs(flat[0]) > 180) {
                    isUTM = true;
                }
            }
        }

        if (isUTM) {
            console.log("Detectado coordenadas UTM (>180). Usando EPSG:32718 (Zona 18S) por defecto.");
            dataProj = 'EPSG:32718';
            if (typeof proj4 === 'undefined') {
                alert("Advertencia: Se detectaron coordenadas UTM pero la librería Proj4js no está cargada. La visualización puede ser incorrecta.");
            }
        }

        var features = format.readFeatures(geojson, {
            dataProjection: dataProj,
            featureProjection: map.getView().getProjection()
        });

        if (features.length === 0) {
            alert("No se encontraron geometrías válidas en el archivo.");
            return;
        }

        var vectorSource = new ol.source.Vector({
            features: features
        });

        var vectorLayer = new ol.layer.Vector({
            source: vectorSource,
            style: new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: '#FFD700', // Gold/Yellow
                    width: 3
                }),
                fill: new ol.style.Fill({
                    color: 'rgba(255, 215, 0, 0.3)'
                }),
                image: new ol.style.Circle({
                    radius: 7,
                    fill: new ol.style.Fill({
                        color: '#FFD700'
                    }),
                    stroke: new ol.style.Stroke({
                        color: '#000',
                        width: 2
                    })
                })
            }),
            title: 'Capa Manual JSON (' + (isUTM ? 'UTM' : 'WGS84') + ')',
            zIndex: 9999
        });

        map.addLayer(vectorLayer);

        console.log("Manual GeoJSON layer added with " + features.length + " features. Proj: " + dataProj);
        alert('Capa agregada correctamente (' + features.length + ' elementos).\nModo: ' + (isUTM ? 'UTM Zona 18S' : 'Coordenadas Geográficas (Lat/Lon)'));
        // Zoom functionality disabled by user request.

    } catch (error) {
        console.error("Error adding manual GeoJSON layer:", error);
        alert("Error al cargar la capa: " + error.message);
    }
}

// Make it global so main.js can call it via iframe.contentWindow
window.addGeoJSONLayer = addGeoJSONLayer;


// --- Message Listener for PostMessage (Cargar Datos Tool) ---
window.addEventListener('message', function (event) {
    var data = event.data;
    if (data && data.tipo === 'archivo-cargado') {
        console.log("Datos recibidos via postMessage:", data.nombre);
        if (data.formato === 'geojson') {
            addGeoJSONLayer(data.datos);
        } else if (data.formato === 'kmz' || data.formato === 'zip') {
            // Optional: Handle KMZ/ZIP if you have a parser (e.g., unzip and toGeoJSON)
            // For now, alert or console log that backend processing might be needed
            // or try to handle simple KML string if passed differently.
            // Given the current setup, we might only support GeoJSON directly unless we add libraries.
            alert("Soporte completo para KMZ/ZIP requiere librerías adicionales. Por favor use GeoJSON.");
        }
    }
});


// --- Map Controls (Buttons, Minimap, Legend) ---

function initMapControls() {
    if (!map) return;
    initSwipe(); // Init styles

    // 0. Home Button code removed from here to be placed below Swipe


    // 1. Swipe Button
    var swipeBtn = document.createElement('button');
    swipeBtn.className = 'swipe-button fas fa-arrows-alt-h'; // FontAwesome icon
    swipeBtn.title = 'Activar/Desactivar Swipe';
    swipeBtn.addEventListener('click', function () {
        if (swipeControl && swipeControl.style.display !== 'none') {
            // Check if it's currently showing
            disableSwipe();
            swipeBtn.style.backgroundColor = 'rgba(255,255,255,.4)';
        } else {
            // Try to enable
            enableSwipe();
            // Only toggle button visual if it actually enabled (is showing)
            if (swipeControl.style.display !== 'none') {
                swipeBtn.style.backgroundColor = '#ccc'; // Active state indication
            } else {
                swipeBtn.style.backgroundColor = 'rgba(255,255,255,.4)'; // Revert if failed
            }
        }
    });

    var swipeControlDiv = document.createElement('div');
    swipeControlDiv.className = 'ol-unselectable ol-control swipe-control';
    swipeControlDiv.appendChild(swipeBtn);

    map.addControl(new ol.control.Control({ element: swipeControlDiv }));

    // 2. Home Button (Zoom to Initial Extent) - MOVED BELOW SWIPE
    var homeExtent = [-8379141.904906, -1333532.002028, -8376246.068603, -1330838.838612];

    var homeBtn = document.createElement('button');
    homeBtn.className = 'fas fa-home';
    homeBtn.title = 'Vista Inicial';
    homeBtn.style.cursor = 'pointer';
    homeBtn.addEventListener('click', function () {
        map.getView().fit(homeExtent, {
            duration: 1000
        });
    });

    var homeControlDiv = document.createElement('div');
    homeControlDiv.className = 'ol-unselectable ol-control home-control';
    homeControlDiv.style.top = '180px'; // Positioned below Swipe (140px + 40px)
    homeControlDiv.style.left = '8px';
    homeControlDiv.style.position = 'absolute';
    homeControlDiv.appendChild(homeBtn);

    map.addControl(new ol.control.Control({ element: homeControlDiv }));


    // 2. Minimap (OverviewMap) - Uses OpenStreetMap
    var overviewLayer = new ol.layer.Tile({
        source: new ol.source.OSM()
    });

    var overviewMapControl = new ol.control.OverviewMap({
        className: 'ol-overviewmap ol-custom-overviewmap',
        layers: [overviewLayer],
        collapseLabel: '\u00BB',
        label: '\u00AB',
        collapsed: false,
        view: new ol.View({
            projection: 'EPSG:3857'
        })
    });
    map.addControl(overviewMapControl);


    // 3. Legend Image (Bottom Right)
    var legendDiv = document.createElement('div');
    legendDiv.className = 'ol-unselectable ol-control legend-control';
    legendDiv.innerHTML = '<b style="display:block;margin-bottom:5px;font-size:12px;">Leyenda</b><img src="../LEYENDA/ZEE_LEYENDA.png" alt="Leyenda" style="max-width:100%;">';

    map.addControl(new ol.control.Control({ element: legendDiv }));

    // 4. Mouse Position (Coordinates)
    var mousePositionControl = new ol.control.MousePosition({
        coordinateFormat: ol.coordinate.createStringXY(5), // 5 decimal places for precision
        projection: 'EPSG:4326', // Show WGS84 coordinates (Lat/Lon)
        className: 'ol-mouse-position',
        undefinedHTML: '&nbsp;'
    });
    map.addControl(mousePositionControl);
}

// Initialize when window loads
window.addEventListener('load', function () {
    setTimeout(initMapControls, 500);
});
