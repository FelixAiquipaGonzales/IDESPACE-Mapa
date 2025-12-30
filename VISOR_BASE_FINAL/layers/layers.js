var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_ImagenSatelital_1 = new ol.layer.Tile({
            'title': 'Imagen Satelital',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var lyr_Rutasdeaccesoadecuadas_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Rutas de acceso adecuadas<br />\
    <img src="styles/legend/Rutasdeaccesoadecuadas_2_0.png" /> Dificil acceso<br />\
    <img src="styles/legend/Rutasdeaccesoadecuadas_2_1.png" /> Acceso complicado<br />\
    <img src="styles/legend/Rutasdeaccesoadecuadas_2_2.png" /> Acceso Regular<br />\
    <img src="styles/legend/Rutasdeaccesoadecuadas_2_3.png" /> Buen acceso<br />\
    <img src="styles/legend/Rutasdeaccesoadecuadas_2_4.png" /> Acceso predilecto<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Rutasdeaccesoadecuadas_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379048.334127, -1332970.823642, -8376286.830664, -1331095.948013]
        })
    });
var lyr_Zonasnaturalmenteidneas_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Zonas naturalmente idóneas<br />\
    <img src="styles/legend/Zonasnaturalmenteidneas_3_0.png" /> Muy mala<br />\
    <img src="styles/legend/Zonasnaturalmenteidneas_3_1.png" /> Mala<br />\
    <img src="styles/legend/Zonasnaturalmenteidneas_3_2.png" /> Regular<br />\
    <img src="styles/legend/Zonasnaturalmenteidneas_3_3.png" /> Idónea<br />\
    <img src="styles/legend/Zonasnaturalmenteidneas_3_4.png" /> Predilecta<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Zonasnaturalmenteidneas_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379044.509494, -1332963.966996, -8376283.015876, -1331099.379184]
        })
    });
var lyr_Zonasseguras_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Zonas seguras<br />\
    <img src="styles/legend/Zonasseguras_4_0.png" /> Muy Insegura<br />\
    <img src="styles/legend/Zonasseguras_4_1.png" /> Insegura<br />\
    <img src="styles/legend/Zonasseguras_4_2.png" /> Regular<br />\
    <img src="styles/legend/Zonasseguras_4_3.png" /> Segura<br />\
    <img src="styles/legend/Zonasseguras_4_4.png" /> Muy Segura<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Zonasseguras_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379049.761662, -1332962.959898, -8376288.267832, -1331098.371683]
        })
    });
var lyr_UnidadEcolgicayEconmica_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Unidad Ecológica y Económica<br />\
    <img src="styles/legend/UnidadEcolgicayEconmica_5_0.png" /> Muy malo<br />\
    <img src="styles/legend/UnidadEcolgicayEconmica_5_1.png" /> Malo<br />\
    <img src="styles/legend/UnidadEcolgicayEconmica_5_2.png" /> Regular<br />\
    <img src="styles/legend/UnidadEcolgicayEconmica_5_3.png" /> Bueno<br />\
    <img src="styles/legend/UnidadEcolgicayEconmica_5_4.png" /> Muy bueno<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/UnidadEcolgicayEconmica_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8379044.509494, -1332963.966996, -8376283.015876, -1331099.379184]
        })
    });
var format_PiscigranjasPropuestas_6 = new ol.format.GeoJSON();
var features_PiscigranjasPropuestas_6 = format_PiscigranjasPropuestas_6.readFeatures(json_PiscigranjasPropuestas_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PiscigranjasPropuestas_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PiscigranjasPropuestas_6.addFeatures(features_PiscigranjasPropuestas_6);
var lyr_PiscigranjasPropuestas_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PiscigranjasPropuestas_6, 
                style: style_PiscigranjasPropuestas_6,
                popuplayertitle: 'Piscigranjas Propuestas',
                interactive: true,
    title: 'Piscigranjas Propuestas<br />\
    <img src="styles/legend/PiscigranjasPropuestas_6_0.png" /> Bueno<br />\
    <img src="styles/legend/PiscigranjasPropuestas_6_1.png" /> Malo<br />\
    <img src="styles/legend/PiscigranjasPropuestas_6_2.png" /> Regular<br />' });
var format_Piscigranjasactuales_7 = new ol.format.GeoJSON();
var features_Piscigranjasactuales_7 = format_Piscigranjasactuales_7.readFeatures(json_Piscigranjasactuales_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Piscigranjasactuales_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Piscigranjasactuales_7.addFeatures(features_Piscigranjasactuales_7);
var lyr_Piscigranjasactuales_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Piscigranjasactuales_7, 
                style: style_Piscigranjasactuales_7,
                popuplayertitle: 'Piscigranjas actuales',
                interactive: true,
                title: '<img src="styles/legend/Piscigranjasactuales_7.png" /> Piscigranjas actuales'
            });
var format_readeestudio_8 = new ol.format.GeoJSON();
var features_readeestudio_8 = format_readeestudio_8.readFeatures(json_readeestudio_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_readeestudio_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_readeestudio_8.addFeatures(features_readeestudio_8);
var lyr_readeestudio_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_readeestudio_8, 
                style: style_readeestudio_8,
                popuplayertitle: 'Área de estudio',
                interactive: true,
                title: '<img src="styles/legend/readeestudio_8.png" /> Área de estudio'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ImagenSatelital_1.setVisible(true);lyr_Rutasdeaccesoadecuadas_2.setVisible(false);lyr_Zonasnaturalmenteidneas_3.setVisible(false);lyr_Zonasseguras_4.setVisible(false);lyr_UnidadEcolgicayEconmica_5.setVisible(false);lyr_PiscigranjasPropuestas_6.setVisible(true);lyr_Piscigranjasactuales_7.setVisible(true);lyr_readeestudio_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ImagenSatelital_1,lyr_Rutasdeaccesoadecuadas_2,lyr_Zonasnaturalmenteidneas_3,lyr_Zonasseguras_4,lyr_UnidadEcolgicayEconmica_5,lyr_PiscigranjasPropuestas_6,lyr_Piscigranjasactuales_7,lyr_readeestudio_8];
lyr_PiscigranjasPropuestas_6.set('fieldAliases', {'ESTADO': 'ESTADO', 'ESTE': 'ESTE', 'NORTE': 'NORTE', 'ID_PISCIGR': 'ID_PISCIGR', 'PESO': 'PESO', 'URL': 'URL', 'CAPA': 'CAPA', });
lyr_Piscigranjasactuales_7.set('fieldAliases', {'POINT_X': 'POINT_X', 'POINT_Y': 'POINT_Y', });
lyr_readeestudio_8.set('fieldAliases', {'NAME': 'NAME', 'LAYER': 'LAYER', 'MAP_NAME': 'MAP_NAME', 'KML_STYLE': 'KML_STYLE', 'tessellate': 'tessellate', 'CLOSED': 'CLOSED', 'BORDER_STY': 'BORDER_STY', 'BORDER_COL': 'BORDER_COL', 'BORDER_WID': 'BORDER_WID', 'FILL_STYLE': 'FILL_STYLE', 'LABEL_POS': 'LABEL_POS', 'FONT_SIZE': 'FONT_SIZE', 'FONT_COLOR': 'FONT_COLOR', 'FONT_CHARS': 'FONT_CHARS', 'FONT_WEIGH': 'FONT_WEIGH', });
lyr_PiscigranjasPropuestas_6.set('fieldImages', {'ESTADO': 'TextEdit', 'ESTE': 'TextEdit', 'NORTE': 'TextEdit', 'ID_PISCIGR': 'TextEdit', 'PESO': 'TextEdit', 'URL': 'TextEdit', 'CAPA': 'TextEdit', });
lyr_Piscigranjasactuales_7.set('fieldImages', {'POINT_X': 'TextEdit', 'POINT_Y': 'TextEdit', });
lyr_readeestudio_8.set('fieldImages', {'NAME': 'TextEdit', 'LAYER': 'TextEdit', 'MAP_NAME': 'TextEdit', 'KML_STYLE': 'TextEdit', 'tessellate': 'Range', 'CLOSED': 'TextEdit', 'BORDER_STY': 'TextEdit', 'BORDER_COL': 'TextEdit', 'BORDER_WID': 'Range', 'FILL_STYLE': 'TextEdit', 'LABEL_POS': 'TextEdit', 'FONT_SIZE': 'Range', 'FONT_COLOR': 'TextEdit', 'FONT_CHARS': 'Range', 'FONT_WEIGH': 'Range', });
lyr_PiscigranjasPropuestas_6.set('fieldLabels', {'ESTADO': 'header label - always visible', 'ESTE': 'hidden field', 'NORTE': 'hidden field', 'ID_PISCIGR': 'hidden field', 'PESO': 'hidden field', 'URL': 'header label - always visible', 'CAPA': 'hidden field', });
lyr_Piscigranjasactuales_7.set('fieldLabels', {'POINT_X': 'no label', 'POINT_Y': 'no label', });
lyr_readeestudio_8.set('fieldLabels', {'NAME': 'no label', 'LAYER': 'no label', 'MAP_NAME': 'no label', 'KML_STYLE': 'no label', 'tessellate': 'no label', 'CLOSED': 'no label', 'BORDER_STY': 'no label', 'BORDER_COL': 'no label', 'BORDER_WID': 'no label', 'FILL_STYLE': 'no label', 'LABEL_POS': 'no label', 'FONT_SIZE': 'no label', 'FONT_COLOR': 'no label', 'FONT_CHARS': 'no label', 'FONT_WEIGH': 'no label', });
lyr_readeestudio_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});