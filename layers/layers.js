var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SpringSites_1 = new ol.format.GeoJSON();
var features_SpringSites_1 = format_SpringSites_1.readFeatures(json_SpringSites_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SpringSites_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SpringSites_1.addFeatures(features_SpringSites_1);
var lyr_SpringSites_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SpringSites_1, 
                style: style_SpringSites_1,
                popuplayertitle: 'Spring Sites',
                interactive: true,
                title: '<img src="styles/legend/SpringSites_1.png" /> Spring Sites'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_SpringSites_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_SpringSites_1];
lyr_SpringSites_1.set('fieldAliases', {'Spring_ID': 'ID', 'Spring_Nam': 'Name', 'Village': 'Town', 'Type': 'Type', 'Discharge': 'Discharge', 'pH': 'pH', 'EC_uScm': 'EC_uScm', 'TDS_mgL': 'TDS_mgL', 'Temp_C': 'Temp_C', 'Status': 'Status', 'Pictures': 'Pictures', });
lyr_SpringSites_1.set('fieldImages', {'Spring_ID': 'ExternalResource', 'Spring_Nam': 'TextEdit', 'Village': 'TextEdit', 'Type': 'TextEdit', 'Discharge': 'TextEdit', 'pH': 'TextEdit', 'EC_uScm': 'Range', 'TDS_mgL': 'Range', 'Temp_C': 'TextEdit', 'Status': 'TextEdit', 'Pictures': 'ExternalResource', });
lyr_SpringSites_1.set('fieldLabels', {'Spring_ID': 'no label', 'Spring_Nam': 'no label', 'Village': 'no label', 'Type': 'no label', 'Discharge': 'no label', 'pH': 'no label', 'EC_uScm': 'no label', 'TDS_mgL': 'no label', 'Temp_C': 'no label', 'Status': 'no label', 'Pictures': 'no label', });
lyr_SpringSites_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});