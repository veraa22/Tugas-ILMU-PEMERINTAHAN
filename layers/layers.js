var wms_layers = [];

var format_gadm41_IDN_shpgadm41_IDN_2shp_0 = new ol.format.GeoJSON();
var features_gadm41_IDN_shpgadm41_IDN_2shp_0 = format_gadm41_IDN_shpgadm41_IDN_2shp_0.readFeatures(json_gadm41_IDN_shpgadm41_IDN_2shp_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gadm41_IDN_shpgadm41_IDN_2shp_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gadm41_IDN_shpgadm41_IDN_2shp_0.addFeatures(features_gadm41_IDN_shpgadm41_IDN_2shp_0);
var lyr_gadm41_IDN_shpgadm41_IDN_2shp_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gadm41_IDN_shpgadm41_IDN_2shp_0, 
                style: style_gadm41_IDN_shpgadm41_IDN_2shp_0,
                popuplayertitle: 'gadm41_IDN_shp — gadm41_IDN_2.shp',
                interactive: true,
                title: '<img src="styles/legend/gadm41_IDN_shpgadm41_IDN_2shp_0.png" /> gadm41_IDN_shp — gadm41_IDN_2.shp'
            });
var format_tugaskelompokILPEM_1 = new ol.format.GeoJSON();
var features_tugaskelompokILPEM_1 = format_tugaskelompokILPEM_1.readFeatures(json_tugaskelompokILPEM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tugaskelompokILPEM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tugaskelompokILPEM_1.addFeatures(features_tugaskelompokILPEM_1);
var lyr_tugaskelompokILPEM_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tugaskelompokILPEM_1, 
                style: style_tugaskelompokILPEM_1,
                popuplayertitle: 'tugaskelompokILPEM',
                interactive: true,
                title: '<img src="styles/legend/tugaskelompokILPEM_1.png" /> tugaskelompokILPEM'
            });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

lyr_gadm41_IDN_shpgadm41_IDN_2shp_0.setVisible(true);lyr_tugaskelompokILPEM_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);
var layersList = [lyr_gadm41_IDN_shpgadm41_IDN_2shp_0,lyr_tugaskelompokILPEM_1,lyr_OpenStreetMap_2];
lyr_gadm41_IDN_shpgadm41_IDN_2shp_0.set('fieldAliases', {'GID_2': 'GID_2', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'NAME_2': 'NAME_2', 'VARNAME_2': 'VARNAME_2', 'NL_NAME_2': 'NL_NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'CC_2': 'CC_2', 'HASC_2': 'HASC_2', });
lyr_tugaskelompokILPEM_1.set('fieldAliases', {'GID_2': 'GID_2', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'NAME_2': 'NAME_2', 'VARNAME_2': 'VARNAME_2', 'NL_NAME_2': 'NL_NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'CC_2': 'CC_2', 'HASC_2': 'HASC_2', });
lyr_gadm41_IDN_shpgadm41_IDN_2shp_0.set('fieldImages', {'GID_2': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'VARNAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'TYPE_2': 'TextEdit', 'ENGTYPE_2': 'TextEdit', 'CC_2': 'TextEdit', 'HASC_2': 'TextEdit', });
lyr_tugaskelompokILPEM_1.set('fieldImages', {'GID_2': '', 'GID_0': '', 'COUNTRY': '', 'GID_1': '', 'NAME_1': '', 'NL_NAME_1': '', 'NAME_2': '', 'VARNAME_2': '', 'NL_NAME_2': '', 'TYPE_2': '', 'ENGTYPE_2': '', 'CC_2': '', 'HASC_2': '', });
lyr_gadm41_IDN_shpgadm41_IDN_2shp_0.set('fieldLabels', {'GID_2': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'NAME_2': 'no label', 'VARNAME_2': 'no label', 'NL_NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'CC_2': 'no label', 'HASC_2': 'no label', });
lyr_tugaskelompokILPEM_1.set('fieldLabels', {'GID_2': 'no label', 'GID_0': 'no label', 'COUNTRY': 'header label - visible with data', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'NAME_2': 'no label', 'VARNAME_2': 'no label', 'NL_NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'CC_2': 'no label', 'HASC_2': 'no label', });
lyr_tugaskelompokILPEM_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});