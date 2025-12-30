// Vista y minimapa
var minimapView = new ol.View({
    center: map.getView().getCenter(),
    zoom: Math.max(map.getView().getZoom() - 4, 2),
    projection: map.getView().getProjection()
});

var minimap = new ol.Map({
    target: 'minimap',
    controls: [],
    interactions: [],
    layers: [
        new ol.layer.Tile({
            source: new ol.source.OSM()
        })
    ],
    view: minimapView
});

// Rectángulo que muestra la vista activa
var extentFeature = new ol.Feature();
var extentLayer = new ol.layer.Vector({
    source: new ol.source.Vector({
        features: [extentFeature]
    }),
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
    minimapView.setZoom(Math.max(view.getZoom() - 4, 2)); // Actualiza Zoom
}

// Escuchar eventos para sincronizar el minimapa en tiempo real
map.getView().on('change:center', updateMiniRect);
map.getView().on('change:resolution', updateMiniRect);
map.on('moveend', updateMiniRect);

// Actualiza al iniciar
updateMiniRect();
