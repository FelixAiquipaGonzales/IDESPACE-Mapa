ol.proj.proj4.register(proj4);

// MAPA PRINCIPAL + CAPAS (ejemplo simplificado)

var lyr_ESRISatellite_0 = new ol.layer.Tile({
    'title': 'ESRI Satellite',
    'type': 'base',
    'opacity': 1.0,
    source: new ol.source.XYZ({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    })
});

// Define capas raster e vector como ejemplo (añadir más según tus capas)
var lyr_ndmi_1 = new ol.layer.Image({
    opacity: 1,
    title: 'ndmi',
    source: new ol.source.ImageStatic({
        url: "./layers/ndmi_1.png",
        projection: 'EPSG:3857',
        alwaysInRange: true,
        imageExtent: [-8379054.741129, -1332974.263763, -8376272.785761, -1331089.082143]
    })
});

lyr_ESRISatellite_0.setVisible(true);
lyr_ndmi_1.setVisible(false);

var map = new ol.Map({
    target: 'map',
    layers: [lyr_ESRISatellite_0, lyr_ndmi_1],
    view: new ol.View({
        center: [-8377063, -1332031], // Ajusta según tus datos, EPSG:3857 por defecto
        zoom: 14
    })
});

// CODIGO SWIPE (ajustado para evitar referencias duplicadas)

var rasterLayers = {
    'ndmi': lyr_ndmi_1
    // Añade más capas swipe si las tienes
};

var currentSwipeLayer = rasterLayers['ndmi'];
var slider = document.getElementById('swipe-slider');
var select = document.getElementById('layer-select');
var swipeContainer = document.getElementById('swipe-container');
var swipeToggleBtn = document.getElementById('swipe-toggle-btn');
var swipeCloseBtn = document.getElementById('swipe-close-btn');
var swipeActive = false;

function removeSwipeEvents(layer) {
    if (!layer) return;
    if (layer._swipeEventsAdded) {
        layer.un('prerender', layer._swipePrerender);
        layer.un('postrender', layer._swipePostrender);
        layer._swipeEventsAdded = false;
    }
}

function addSwipeEvents(layer) {
    if (!layer) return;
    layer._swipePrerender = function (event) {
        var ctx = event.context;
        var width = ctx.canvas.width * (slider.value / 100);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, width, ctx.canvas.height);
        ctx.clip();
    };
    layer._swipePostrender = function (event) {
        var ctx = event.context;
        ctx.restore();
    };
    layer.on('prerender', layer._swipePrerender);
    layer.on('postrender', layer._swipePostrender);
    layer._swipeEventsAdded = true;
}

function activateSwipeUI() {
    swipeContainer.style.display = 'block';
    addSwipeEvents(currentSwipeLayer);
    swipeActive = true;
    map.render();
}

function deactivateSwipeUI() {
    swipeContainer.style.display = 'none';
    removeSwipeEvents(currentSwipeLayer);
    swipeActive = false;
    map.render();
}

swipeToggleBtn.addEventListener('click', function () {
    if (!swipeActive) activateSwipeUI();
    else deactivateSwipeUI();
});
swipeCloseBtn.addEventListener('click', function () {
    deactivateSwipeUI();
});
slider.addEventListener('input', function () {
    map.render();
});
select.addEventListener('change', function () {
    removeSwipeEvents(currentSwipeLayer);
    currentSwipeLayer = rasterLayers[select.value];
    if (swipeActive) addSwipeEvents(currentSwipeLayer);
    map.render();
});





// Vista del minimapa sincronizada con mapa principal
var minimapView = new ol.View({
    center: map.getView().getCenter(),
    zoom: Math.max(map.getView().getZoom() - 4, 2),
    projection: map.getView().getProjection()
});

// Crear minimapa
var minimap = new ol.Map({
    target: 'minimap',
    controls: [],
    interactions: [],
    layers: [new ol.layer.Tile({ source: new ol.source.OSM() })],
    view: minimapView
});

// Crea el rectángulo de área visible
var extentFeature = new ol.Feature();
var extentLayer = new ol.layer.Vector({
    source: new ol.source.Vector({ features: [extentFeature] }),
    style: new ol.style.Style({
        stroke: new ol.style.Stroke({ color: 'rgba(121,34,189,0.9)', width: 2 }),
        fill: new ol.style.Fill({ color: 'rgba(121,34,189,0.1)' })
    })
});
minimap.addLayer(extentLayer);

// Función para actualizar el rectángulo y la vista del minimapa
function updateMiniRect() {
    var view = map.getView();
    var size = map.getSize();
    if (!size) return;
    var extent = view.calculateExtent(size);
    extentFeature.setGeometry(ol.geom.Polygon.fromExtent(extent));
    minimapView.setCenter(view.getCenter());
    minimapView.setZoom(Math.max(view.getZoom() - 4, 2));
}

// Escucha eventos para sincronización
map.getView().on('change:center', updateMiniRect);
map.getView().on('change:resolution', updateMiniRect);
map.on('moveend', updateMiniRect);

// Actualiza al cargar
updateMiniRect();
