ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-8379504.275630, -1333526.557336, -8375452.294638, -1330585.952133]);
var wms_layers = [];

      var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });


var lyr_ndmi_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Índice de humedad de diferencia normalizada<br />\
    <img src="styles/legend/ndmi_1_0.png" /> Infertilidad<br />\
    <img src="styles/legend/ndmi_1_1.png" /> Estrés Hidrico<br />\
    <img src="styles/legend/ndmi_1_2.png" /> Vegetación Baja<br />\
    <img src="styles/legend/ndmi_1_3.png" /> Vegetación Semi-Baja<br />\
    <img src="styles/legend/ndmi_1_4.png" /> Vegetación Moderada<br />\
    <img src="styles/legend/ndmi_1_5.png" /> Vegetación Vigorosa<br />\
    <img src="styles/legend/ndmi_1_6.png" /> Humedad Baja<br />\
    <img src="styles/legend/ndmi_1_7.png" /> Humedad Semi-Baja<br />\
    <img src="styles/legend/ndmi_1_8.png" /> Humedad Moderada<br />\
    <img src="styles/legend/ndmi_1_9.png" /> Excelente Humedad<br />\
    <img src="styles/legend/ndmi_1_10.png" /> Nubosidad 01<br />\
    <img src="styles/legend/ndmi_1_11.png" /> Nubosidad 02<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ndmi_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379054.741129, -1332974.263763, -8376272.785761, -1331089.082143]
        })
    });
var lyr_savi_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Índice de Vegetación Ajustado al Suelo<br />\
    <img src="styles/legend/savi_2_0.png" /> Suelo Rocoso<br />\
    <img src="styles/legend/savi_2_1.png" /> Suelo Desnudo 01<br />\
    <img src="styles/legend/savi_2_2.png" /> Suelo Desnudo 02<br />\
    <img src="styles/legend/savi_2_3.png" /> Suelo Arido<br />\
    <img src="styles/legend/savi_2_4.png" /> Suelo con restos de Vegetación<br />\
    <img src="styles/legend/savi_2_5.png" /> Vegetación Enferma<br />\
    <img src="styles/legend/savi_2_6.png" /> Vegetación Semi-Enferma<br />\
    <img src="styles/legend/savi_2_7.png" /> Vegetación Moderadamente sana<br />\
    <img src="styles/legend/savi_2_8.png" /> Vegetación Vigorosa<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/savi_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379054.741129, -1332974.263763, -8376272.785761, -1331089.082143]
        })
    });
var lyr_ZEE_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Unidad Ecológica y Económica<br />\
    <img src="styles/legend/ZEE_3_0.png" /> Muy Malo<br />\
    <img src="styles/legend/ZEE_3_1.png" /> Malo<br />\
    <img src="styles/legend/ZEE_3_2.png" /> Regular<br />\
    <img src="styles/legend/ZEE_3_3.png" /> Bueno<br />\
    <img src="styles/legend/ZEE_3_4.png" /> Muy Bueno<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ZEE_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379044.509494, -1332963.966996, -8376283.015876, -1331099.379184]
        })
    });
var format_Areadeestudio_4 = new ol.format.GeoJSON();
var features_Areadeestudio_4 = format_Areadeestudio_4.readFeatures(json_Areadeestudio_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Areadeestudio_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areadeestudio_4.addFeatures(features_Areadeestudio_4);
var lyr_Areadeestudio_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areadeestudio_4, 
                style: style_Areadeestudio_4,
                popuplayertitle: 'Area de estudio',
                interactive: false,
                title: '<img src="styles/legend/Areadeestudio_4.png" /> Area de estudio'
            });
var format_piscigranjasactuales_5 = new ol.format.GeoJSON();
var features_piscigranjasactuales_5 = format_piscigranjasactuales_5.readFeatures(json_piscigranjasactuales_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piscigranjasactuales_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piscigranjasactuales_5.addFeatures(features_piscigranjasactuales_5);
var lyr_piscigranjasactuales_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piscigranjasactuales_5, 
                style: style_piscigranjasactuales_5,
                popuplayertitle: 'Construcciones Actuales',
                interactive: true,
                title: '<img src="styles/legend/piscigranjasactuales_5.png" /> piscigranjas actuales'
            });
var format_piscigranjas_finales_6 = new ol.format.GeoJSON();
var features_piscigranjas_finales_6 = format_piscigranjas_finales_6.readFeatures(json_piscigranjas_finales_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piscigranjas_finales_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piscigranjas_finales_6.addFeatures(features_piscigranjas_finales_6);
var lyr_piscigranjas_finales_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piscigranjas_finales_6, 
                style: style_piscigranjas_finales_6,
                popuplayertitle: 'Propuesta de construcción',
                interactive: true,
    title: 'Construccones de piscigranjas<br />\
    <img src="styles/legend/piscigranjas_finales_6_0.png" /> Bueno<br />\
    <img src="styles/legend/piscigranjas_finales_6_1.png" /> Malo<br />\
    <img src="styles/legend/piscigranjas_finales_6_2.png" /> Regular<br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_ndmi_1.setVisible(false);lyr_savi_2.setVisible(false);lyr_ZEE_3.setVisible(false);lyr_Areadeestudio_4.setVisible(true);lyr_piscigranjasactuales_5.setVisible(true);lyr_piscigranjas_finales_6.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_ndmi_1,lyr_savi_2,lyr_ZEE_3,lyr_Areadeestudio_4,lyr_piscigranjasactuales_5,lyr_piscigranjas_finales_6];
lyr_Areadeestudio_4.set('fieldAliases', {'NAME': 'NAME', 'LAYER': 'LAYER', 'MAP_NAME': 'MAP_NAME', 'KML_STYLE': 'KML_STYLE', 'tessellate': 'tessellate', 'CLOSED': 'CLOSED', 'BORDER_STY': 'BORDER_STY', 'BORDER_COL': 'BORDER_COL', 'BORDER_WID': 'BORDER_WID', 'FILL_STYLE': 'FILL_STYLE', 'LABEL_POS': 'LABEL_POS', 'FONT_SIZE': 'FONT_SIZE', 'FONT_COLOR': 'FONT_COLOR', 'FONT_CHARS': 'FONT_CHARS', 'FONT_WEIGH': 'FONT_WEIGH', });
lyr_piscigranjasactuales_5.set('fieldAliases', {});
lyr_piscigranjas_finales_6.set('fieldAliases', {'Estado': 'Estado', 'POINT_X': 'POINT_X', 'POINT_Y': 'POINT_Y', });
lyr_Areadeestudio_4.set('fieldImages', {'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'MAP_NAME': 'TextEdit', 'KML_STYLE': 'TextEdit', 'tessellate': 'Range', 'CLOSED': 'TextEdit', 'BORDER_STY': 'TextEdit', 'BORDER_COL': 'TextEdit', 'BORDER_WID': 'Range', 'FILL_STYLE': 'TextEdit', 'LABEL_POS': 'TextEdit', 'FONT_SIZE': 'Range', 'FONT_COLOR': 'TextEdit', 'FONT_CHARS': 'Range', 'FONT_WEIGH': 'Range', });
lyr_piscigranjasactuales_5.set('fieldImages', {});
lyr_piscigranjas_finales_6.set('fieldImages', {'Estado': 'TextEdit', 'POINT_X': 'TextEdit', 'POINT_Y': 'TextEdit', });
lyr_Areadeestudio_4.set('fieldLabels', {'NAME': 'no label', 'LAYER': 'no label', 'MAP_NAME': 'no label', 'KML_STYLE': 'no label', 'tessellate': 'no label', 'CLOSED': 'no label', 'BORDER_STY': 'no label', 'BORDER_COL': 'no label', 'BORDER_WID': 'no label', 'FILL_STYLE': 'no label', 'LABEL_POS': 'no label', 'FONT_SIZE': 'no label', 'FONT_COLOR': 'no label', 'FONT_CHARS': 'no label', 'FONT_WEIGH': 'no label', });
lyr_piscigranjasactuales_5.set('fieldLabels', {'Id': 'no label', });
lyr_piscigranjas_finales_6.set('fieldLabels', {'Estado': 'header label - always visible', 'POINT_X': 'hidden field', 'POINT_Y': 'hidden field', });
lyr_piscigranjas_finales_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
// Listado de capas swipeables - ajusta los nombres con los de tu código
var rasterLayers = {
  'ndmi': lyr_ndmi_1,
  'savi': lyr_savi_2,
  'zee': lyr_ZEE_3
};

var currentSwipeLayer = rasterLayers['ndmi']; // NDMI por defecto
var slider = document.getElementById('swipe-slider');
var select = document.getElementById('layer-select');

// Función para limpiar listeners anteriores de swipe en cada cambio
function removeSwipeEvents(layer) {
  if (layer._swipeEventsAdded) {
    layer.un('prerender', layer._swipePrerender);
    layer.un('postrender', layer._swipePostrender);
    layer._swipeEventsAdded = false;
  }
}

var swipeLayer = lyr_ndmi_1; // Por defecto NDMI
var currentSwipeLayer = swipeLayer;

var slider = document.getElementById('swipe-slider');
var select = document.getElementById('layer-select');
var swipeContainer = document.getElementById('swipe-container');
var swipeToggleBtn = document.getElementById('swipe-toggle-btn');

function removeSwipeEvents(layer) {
  if (layer._swipeEventsAdded) {
    layer.un('prerender', layer._swipePrerender);
    layer.un('postrender', layer._swipePostrender);
    layer._swipeEventsAdded = false;
  }
}

function addSwipeEvents(layer) {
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

// Ajusta tus nombres de capas si es necesario
var rasterLayers = {
  'NDMI': lyr_ndmi_1,
  'SAVI': lyr_savi_2,
  'UEE': lyr_ZEE_3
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

