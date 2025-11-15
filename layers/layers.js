ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([88445.424266, 9226113.699011, 264108.184614, 9669541.549750]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" /> Departamento'
            });
var format_Provinciasdeamazonas_2 = new ol.format.GeoJSON();
var features_Provinciasdeamazonas_2 = format_Provinciasdeamazonas_2.readFeatures(json_Provinciasdeamazonas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Provinciasdeamazonas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provinciasdeamazonas_2.addFeatures(features_Provinciasdeamazonas_2);
var lyr_Provinciasdeamazonas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provinciasdeamazonas_2, 
                style: style_Provinciasdeamazonas_2,
                popuplayertitle: 'Provincias de amazonas ',
                interactive: true,
                title: '<img src="styles/legend/Provinciasdeamazonas_2.png" /> Provincias de amazonas '
            });
var format_Rutas_vias_3 = new ol.format.GeoJSON();
var features_Rutas_vias_3 = format_Rutas_vias_3.readFeatures(json_Rutas_vias_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Rutas_vias_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rutas_vias_3.addFeatures(features_Rutas_vias_3);
var lyr_Rutas_vias_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rutas_vias_3, 
                style: style_Rutas_vias_3,
                popuplayertitle: 'Rutas_vias',
                interactive: true,
                title: '<img src="styles/legend/Rutas_vias_3.png" /> Rutas_vias'
            });
var format_IE_P_4 = new ol.format.GeoJSON();
var features_IE_P_4 = format_IE_P_4.readFeatures(json_IE_P_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_IE_P_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IE_P_4.addFeatures(features_IE_P_4);
var lyr_IE_P_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IE_P_4, 
                style: style_IE_P_4,
                popuplayertitle: 'IE_P',
                interactive: true,
                title: '<img src="styles/legend/IE_P_4.png" /> IE_P'
            });
var format_Rios_5 = new ol.format.GeoJSON();
var features_Rios_5 = format_Rios_5.readFeatures(json_Rios_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Rios_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rios_5.addFeatures(features_Rios_5);
var lyr_Rios_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rios_5, 
                style: style_Rios_5,
                popuplayertitle: 'Rios',
                interactive: true,
                title: '<img src="styles/legend/Rios_5.png" /> Rios'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_Provinciasdeamazonas_2.setVisible(true);lyr_Rutas_vias_3.setVisible(true);lyr_IE_P_4.setVisible(true);lyr_Rios_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_Provinciasdeamazonas_2,lyr_Rutas_vias_3,lyr_IE_P_4,lyr_Rios_5];
lyr_Departamento_1.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_Provinciasdeamazonas_2.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'Hiper_Imagen': 'Hiper_Imagen', 'Hiper_texto': 'Hiper_texto', 'Hiper_video': 'Hiper_video', });
lyr_Rutas_vias_3.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_IE_P_4.set('fieldAliases', {'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_Rios_5.set('fieldAliases', {'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', });
lyr_Departamento_1.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_Provinciasdeamazonas_2.set('fieldImages', {'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'Hiper_Imagen': 'ExternalResource', 'Hiper_texto': 'ExternalResource', 'Hiper_video': 'ExternalResource', });
lyr_Rutas_vias_3.set('fieldImages', {'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_IE_P_4.set('fieldImages', {'CODLOCAL': '', 'NOMCPSIG': '', 'FUENTE_LOC': '', 'FTE_LOCD': '', 'X_LONGITUD': '', 'Y_LATITUD': '', 'CORD_YX': '', 'NALT_LOCAL': '', 'CEN_EDU_L': '', 'CODCPSIG': '', });
lyr_Rios_5.set('fieldImages', {'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', });
lyr_Departamento_1.set('fieldLabels', {'NOMBDEP': 'inline label - always visible', 'COUNT': 'inline label - always visible', 'FIRST_IDDP': 'inline label - always visible', 'HECTARES': 'inline label - always visible', });
lyr_Provinciasdeamazonas_2.set('fieldLabels', {'COUNT': 'inline label - always visible', 'FIRST_IDPR': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'LAST_DCTO': 'inline label - always visible', 'LAST_LEY': 'inline label - always visible', 'FIRST_FECH': 'inline label - always visible', 'LAST_FECHA': 'inline label - always visible', 'MIN_SHAPE_': 'inline label - always visible', 'ha': 'inline label - always visible', 'Hiper_Imagen': 'inline label - always visible', 'Hiper_texto': 'inline label - always visible', 'Hiper_video': 'inline label - always visible', });
lyr_Rutas_vias_3.set('fieldLabels', {'RODADURA': 'inline label - always visible', 'COD_DS11': 'inline label - always visible', 'COD_DS12': 'inline label - always visible', 'TRAY_DS12': 'inline label - always visible', 'TRAY_DS11': 'inline label - always visible', 'UBIGEO': 'inline label - always visible', 'DEP': 'inline label - always visible', 'PROV': 'inline label - always visible', 'COD_DEP': 'inline label - always visible', 'COD_PROV': 'inline label - always visible', 'LONG_KM': 'inline label - always visible', 'OBS': 'inline label - always visible', 'SENTIDO': 'inline label - always visible', 'BASE': 'inline label - always visible', 'DATA': 'inline label - always visible', 'FECHA_ACTU': 'inline label - visible with data', 'FUENTE': 'inline label - always visible', 'COD_RODADU': 'inline label - always visible', 'NOMBDIST': 'inline label - always visible', 'CAPITAL': 'inline label - always visible', });
lyr_IE_P_4.set('fieldLabels', {'CODLOCAL': 'inline label - always visible', 'NOMCPSIG': 'inline label - always visible', 'FUENTE_LOC': 'inline label - always visible', 'FTE_LOCD': 'inline label - always visible', 'X_LONGITUD': 'inline label - always visible', 'Y_LATITUD': 'inline label - always visible', 'CORD_YX': 'inline label - always visible', 'NALT_LOCAL': 'inline label - always visible', 'CEN_EDU_L': 'inline label - always visible', 'CODCPSIG': 'inline label - always visible', });
lyr_Rios_5.set('fieldLabels', {'COD_DS11': 'inline label - always visible', 'COD_DS12': 'header label - always visible', 'TRAY_DS12': 'inline label - always visible', 'TRAY_DS11': 'header label - always visible', 'UBIGEO': 'inline label - always visible', 'DEP': 'inline label - always visible', 'PROV': 'inline label - always visible', 'COD_DEP': 'inline label - always visible', 'COD_PROV': 'inline label - always visible', 'LONG_KM': 'inline label - visible with data', 'OBS': 'inline label - always visible', });
lyr_Rios_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});