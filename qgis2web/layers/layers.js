var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaSawangan_1 = new ol.format.GeoJSON();
var features_DesaSawangan_1 = format_DesaSawangan_1.readFeatures(json_DesaSawangan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSawangan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSawangan_1.addFeatures(features_DesaSawangan_1);
var lyr_DesaSawangan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSawangan_1, 
                style: style_DesaSawangan_1,
                popuplayertitle: 'Desa Sawangan',
                interactive: true,
                title: '<img src="styles/legend/DesaSawangan_1.png" /> Desa Sawangan'
            });
var format_DesaPancurendang_2 = new ol.format.GeoJSON();
var features_DesaPancurendang_2 = format_DesaPancurendang_2.readFeatures(json_DesaPancurendang_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPancurendang_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPancurendang_2.addFeatures(features_DesaPancurendang_2);
var lyr_DesaPancurendang_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPancurendang_2, 
                style: style_DesaPancurendang_2,
                popuplayertitle: 'Desa Pancurendang',
                interactive: true,
                title: '<img src="styles/legend/DesaPancurendang_2.png" /> Desa Pancurendang'
            });
var format_DesaPancasan_3 = new ol.format.GeoJSON();
var features_DesaPancasan_3 = format_DesaPancasan_3.readFeatures(json_DesaPancasan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPancasan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPancasan_3.addFeatures(features_DesaPancasan_3);
var lyr_DesaPancasan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPancasan_3, 
                style: style_DesaPancasan_3,
                popuplayertitle: 'Desa Pancasan',
                interactive: true,
                title: '<img src="styles/legend/DesaPancasan_3.png" /> Desa Pancasan'
            });
var format_DesaAjibarangWetan_4 = new ol.format.GeoJSON();
var features_DesaAjibarangWetan_4 = format_DesaAjibarangWetan_4.readFeatures(json_DesaAjibarangWetan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaAjibarangWetan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaAjibarangWetan_4.addFeatures(features_DesaAjibarangWetan_4);
var lyr_DesaAjibarangWetan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaAjibarangWetan_4, 
                style: style_DesaAjibarangWetan_4,
                popuplayertitle: 'Desa Ajibarang Wetan',
                interactive: true,
                title: '<img src="styles/legend/DesaAjibarangWetan_4.png" /> Desa Ajibarang Wetan'
            });
var format_KecamatanAjibarang_5 = new ol.format.GeoJSON();
var features_KecamatanAjibarang_5 = format_KecamatanAjibarang_5.readFeatures(json_KecamatanAjibarang_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanAjibarang_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanAjibarang_5.addFeatures(features_KecamatanAjibarang_5);
var lyr_KecamatanAjibarang_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanAjibarang_5, 
                style: style_KecamatanAjibarang_5,
                popuplayertitle: 'Kecamatan Ajibarang',
                interactive: true,
                title: '<img src="styles/legend/KecamatanAjibarang_5.png" /> Kecamatan Ajibarang'
            });
var format_PointDesaSawangan_6 = new ol.format.GeoJSON();
var features_PointDesaSawangan_6 = format_PointDesaSawangan_6.readFeatures(json_PointDesaSawangan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaSawangan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaSawangan_6.addFeatures(features_PointDesaSawangan_6);
var lyr_PointDesaSawangan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaSawangan_6, 
                style: style_PointDesaSawangan_6,
                popuplayertitle: 'Point Desa Sawangan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaSawangan_6.png" /> Point Desa Sawangan'
            });
var format_PointDesaPancurendang_7 = new ol.format.GeoJSON();
var features_PointDesaPancurendang_7 = format_PointDesaPancurendang_7.readFeatures(json_PointDesaPancurendang_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaPancurendang_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaPancurendang_7.addFeatures(features_PointDesaPancurendang_7);
var lyr_PointDesaPancurendang_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaPancurendang_7, 
                style: style_PointDesaPancurendang_7,
                popuplayertitle: 'Point Desa Pancurendang',
                interactive: true,
                title: '<img src="styles/legend/PointDesaPancurendang_7.png" /> Point Desa Pancurendang'
            });
var format_PointDesaPancasan_8 = new ol.format.GeoJSON();
var features_PointDesaPancasan_8 = format_PointDesaPancasan_8.readFeatures(json_PointDesaPancasan_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaPancasan_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaPancasan_8.addFeatures(features_PointDesaPancasan_8);
var lyr_PointDesaPancasan_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaPancasan_8, 
                style: style_PointDesaPancasan_8,
                popuplayertitle: 'Point Desa Pancasan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaPancasan_8.png" /> Point Desa Pancasan'
            });
var format_PointDesaAjibarangWetan_9 = new ol.format.GeoJSON();
var features_PointDesaAjibarangWetan_9 = format_PointDesaAjibarangWetan_9.readFeatures(json_PointDesaAjibarangWetan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointDesaAjibarangWetan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointDesaAjibarangWetan_9.addFeatures(features_PointDesaAjibarangWetan_9);
var lyr_PointDesaAjibarangWetan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointDesaAjibarangWetan_9, 
                style: style_PointDesaAjibarangWetan_9,
                popuplayertitle: 'Point Desa Ajibarang Wetan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaAjibarangWetan_9.png" /> Point Desa Ajibarang Wetan'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaSawangan_1.setVisible(true);lyr_DesaPancurendang_2.setVisible(true);lyr_DesaPancasan_3.setVisible(true);lyr_DesaAjibarangWetan_4.setVisible(true);lyr_KecamatanAjibarang_5.setVisible(true);lyr_PointDesaSawangan_6.setVisible(true);lyr_PointDesaPancurendang_7.setVisible(true);lyr_PointDesaPancasan_8.setVisible(true);lyr_PointDesaAjibarangWetan_9.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaSawangan_1,lyr_DesaPancurendang_2,lyr_DesaPancasan_3,lyr_DesaAjibarangWetan_4,lyr_KecamatanAjibarang_5,lyr_PointDesaSawangan_6,lyr_PointDesaPancurendang_7,lyr_PointDesaPancasan_8,lyr_PointDesaAjibarangWetan_9];
lyr_DesaSawangan_1.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaPancurendang_2.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaPancasan_3.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaAjibarangWetan_4.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_KecamatanAjibarang_5.set('fieldAliases', {'kode_kec': 'kode_kec', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'kecamata': 'kecamata', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'fid': 'fid', 'nama': 'nama', 'label': 'label', });
lyr_PointDesaSawangan_6.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_PointDesaPancurendang_7.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_PointDesaPancasan_8.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_PointDesaAjibarangWetan_9.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaSawangan_1.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'Range', 'LuasWil': 'Range', });
lyr_DesaPancurendang_2.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'Range', 'LuasWil': 'Range', });
lyr_DesaPancasan_3.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_DesaAjibarangWetan_4.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'Range', 'LuasWil': 'Range', });
lyr_KecamatanAjibarang_5.set('fieldImages', {'kode_kec': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'kecamata': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'fid': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_PointDesaSawangan_6.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_PointDesaPancurendang_7.set('fieldImages', {'fid': '', 'ori_name': '', 'kode_kec': '', 'kode_kd': '', 'kode_kk': '', 'kode_pro': '', 'tipe_kd': '', 'kecamata': '', 'kel_desa': '', 'kab_kota': '', 'provinsi': '', 'jenis_kd': '', 'nama': '', 'label': '', 'JmlPend': '', 'LuasWil': '', });
lyr_PointDesaPancasan_8.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_PointDesaAjibarangWetan_9.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_DesaSawangan_1.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_DesaPancurendang_2.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_DesaPancasan_3.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_DesaAjibarangWetan_4.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_KecamatanAjibarang_5.set('fieldLabels', {'kode_kec': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'kecamata': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'fid': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_PointDesaSawangan_6.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaPancurendang_7.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaPancasan_8.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaAjibarangWetan_9.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaAjibarangWetan_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});