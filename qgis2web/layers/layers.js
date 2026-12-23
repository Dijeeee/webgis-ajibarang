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
maxResolution:2.5204019537035762,
 minResolution:0.28004466152261964,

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
maxResolution:2.5204019537035762,
 minResolution:0.28004466152261964,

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
maxResolution:2.5204019537035762,
 minResolution:0.28004466152261964,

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
maxResolution:2.5204019537035762,
 minResolution:0.28004466152261964,

                style: style_PointDesaAjibarangWetan_9,
                popuplayertitle: 'Point Desa Ajibarang Wetan',
                interactive: true,
                title: '<img src="styles/legend/PointDesaAjibarangWetan_9.png" /> Point Desa Ajibarang Wetan'
            });
var format_JlRW_10 = new ol.format.GeoJSON();
var features_JlRW_10 = format_JlRW_10.readFeatures(json_JlRW_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlRW_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlRW_10.addFeatures(features_JlRW_10);
var lyr_JlRW_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlRW_10,
maxResolution:2.240357292180957,
 minResolution:0.7001116538065492,

                style: style_JlRW_10,
                popuplayertitle: 'Jl. RW',
                interactive: true,
    title: 'Jl. RW<br />\
    <img src="styles/legend/JlRW_10_0.png" /> Jl. RW 001<br />\
    <img src="styles/legend/JlRW_10_1.png" /> Jl. RW 002<br />\
    <img src="styles/legend/JlRW_10_2.png" /> Jl. RW 003<br />\
    <img src="styles/legend/JlRW_10_3.png" /> Jl. RW 004<br />\
    <img src="styles/legend/JlRW_10_4.png" /> Jl. RW 005<br />\
    <img src="styles/legend/JlRW_10_5.png" /> Jl. RW 006<br />' });
var format_JlRT_11 = new ol.format.GeoJSON();
var features_JlRT_11 = format_JlRT_11.readFeatures(json_JlRT_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlRT_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlRT_11.addFeatures(features_JlRT_11);
var lyr_JlRT_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlRT_11,
maxResolution:1.4002233076130983,
 minResolution:0.28004466152261964,

                style: style_JlRT_11,
                popuplayertitle: 'Jl. RT',
                interactive: true,
    title: 'Jl. RT<br />\
    <img src="styles/legend/JlRT_11_0.png" /> Jl. RT 001<br />\
    <img src="styles/legend/JlRT_11_1.png" /> Jl. RT 003<br />\
    <img src="styles/legend/JlRT_11_2.png" /> Jl. RT 004<br />\
    <img src="styles/legend/JlRT_11_3.png" /> Jl. RT 005<br />\
    <img src="styles/legend/JlRT_11_4.png" /> Jl. RT 006<br />\
    <img src="styles/legend/JlRT_11_5.png" /> Jl. RT 007<br />\
    <img src="styles/legend/JlRT_11_6.png" /> Jl. RT 008<br />' });
var format_JlDesa_12 = new ol.format.GeoJSON();
var features_JlDesa_12 = format_JlDesa_12.readFeatures(json_JlDesa_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlDesa_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlDesa_12.addFeatures(features_JlDesa_12);
var lyr_JlDesa_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlDesa_12,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_JlDesa_12,
                popuplayertitle: 'Jl. Desa ',
                interactive: true,
    title: 'Jl. Desa <br />\
    <img src="styles/legend/JlDesa_12_0.png" /> Jl. Blabursari<br />\
    <img src="styles/legend/JlDesa_12_1.png" /> Jl. Gunung Tugel<br />\
    <img src="styles/legend/JlDesa_12_2.png" /> Jl. Karang Dawung - Sawangan<br />\
    <img src="styles/legend/JlDesa_12_3.png" /> Jl. Sabrang Gati<br />\
    <img src="styles/legend/JlDesa_12_4.png" /> Jl. Sabrangsari<br />\
    <img src="styles/legend/JlDesa_12_5.png" /> Jl. Wlaharsari<br />\
    <img src="styles/legend/JlDesa_12_6.png" /> Jl.Sabrangsari<br />' });
var format_JlPTSemenBima_13 = new ol.format.GeoJSON();
var features_JlPTSemenBima_13 = format_JlPTSemenBima_13.readFeatures(json_JlPTSemenBima_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlPTSemenBima_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlPTSemenBima_13.addFeatures(features_JlPTSemenBima_13);
var lyr_JlPTSemenBima_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlPTSemenBima_13,
maxResolution:3.500558269032745,
 minResolution:0.7001116538065492,

                style: style_JlPTSemenBima_13,
                popuplayertitle: 'Jl. PT Semen Bima',
                interactive: true,
                title: '<img src="styles/legend/JlPTSemenBima_13.png" /> Jl. PT Semen Bima'
            });
var format_JlKabupaten_14 = new ol.format.GeoJSON();
var features_JlKabupaten_14 = format_JlKabupaten_14.readFeatures(json_JlKabupaten_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JlKabupaten_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JlKabupaten_14.addFeatures(features_JlKabupaten_14);
var lyr_JlKabupaten_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JlKabupaten_14, 
                style: style_JlKabupaten_14,
                popuplayertitle: 'Jl. Kabupaten',
                interactive: true,
                title: '<img src="styles/legend/JlKabupaten_14.png" /> Jl. Kabupaten'
            });
var format_LineSawangan_15 = new ol.format.GeoJSON();
var features_LineSawangan_15 = format_LineSawangan_15.readFeatures(json_LineSawangan_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineSawangan_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineSawangan_15.addFeatures(features_LineSawangan_15);
var lyr_LineSawangan_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineSawangan_15,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_LineSawangan_15,
                popuplayertitle: 'Line Sawangan',
                interactive: true,
                title: '<img src="styles/legend/LineSawangan_15.png" /> Line Sawangan'
            });
var format_LineAjibarangWetan_16 = new ol.format.GeoJSON();
var features_LineAjibarangWetan_16 = format_LineAjibarangWetan_16.readFeatures(json_LineAjibarangWetan_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LineAjibarangWetan_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LineAjibarangWetan_16.addFeatures(features_LineAjibarangWetan_16);
var lyr_LineAjibarangWetan_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LineAjibarangWetan_16,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_LineAjibarangWetan_16,
                popuplayertitle: 'Line Ajibarang Wetan',
                interactive: true,
    title: 'Line Ajibarang Wetan<br />\
    <img src="styles/legend/LineAjibarangWetan_16_0.png" /> residential<br />\
    <img src="styles/legend/LineAjibarangWetan_16_1.png" /> service<br />\
    <img src="styles/legend/LineAjibarangWetan_16_2.png" /> tertiary<br />\
    <img src="styles/legend/LineAjibarangWetan_16_3.png" /> trunk<br />\
    <img src="styles/legend/LineAjibarangWetan_16_4.png" /> trunk_link<br />' });
var format_LinePancurendang_17 = new ol.format.GeoJSON();
var features_LinePancurendang_17 = format_LinePancurendang_17.readFeatures(json_LinePancurendang_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LinePancurendang_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LinePancurendang_17.addFeatures(features_LinePancurendang_17);
var lyr_LinePancurendang_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LinePancurendang_17,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_LinePancurendang_17,
                popuplayertitle: 'Line Pancurendang',
                interactive: true,
    title: 'Line Pancurendang<br />\
    <img src="styles/legend/LinePancurendang_17_0.png" /> living_street<br />\
    <img src="styles/legend/LinePancurendang_17_1.png" /> residential<br />\
    <img src="styles/legend/LinePancurendang_17_2.png" /> service<br />\
    <img src="styles/legend/LinePancurendang_17_3.png" /> tertiary<br />\
    <img src="styles/legend/LinePancurendang_17_4.png" /> trunk<br />' });
var format_RumahSaya_18 = new ol.format.GeoJSON();
var features_RumahSaya_18 = format_RumahSaya_18.readFeatures(json_RumahSaya_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RumahSaya_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RumahSaya_18.addFeatures(features_RumahSaya_18);
var lyr_RumahSaya_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RumahSaya_18,
maxResolution:3.080491276748816,
 minResolution:0.28004466152261964,

                style: style_RumahSaya_18,
                popuplayertitle: 'Rumah Saya',
                interactive: true,
                title: '<img src="styles/legend/RumahSaya_18.png" /> Rumah Saya'
            });
var format_Pendidikan_19 = new ol.format.GeoJSON();
var features_Pendidikan_19 = format_Pendidikan_19.readFeatures(json_Pendidikan_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_19.addFeatures(features_Pendidikan_19);
var lyr_Pendidikan_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_19,
maxResolution:3.080491276748816,
 minResolution:0.28004466152261964,

                style: style_Pendidikan_19,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_19.png" /> Pendidikan'
            });
var format_Ibadah_20 = new ol.format.GeoJSON();
var features_Ibadah_20 = format_Ibadah_20.readFeatures(json_Ibadah_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ibadah_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ibadah_20.addFeatures(features_Ibadah_20);
var lyr_Ibadah_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ibadah_20,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_Ibadah_20,
                popuplayertitle: 'Ibadah',
                interactive: true,
                title: '<img src="styles/legend/Ibadah_20.png" /> Ibadah'
            });
var format_Hiburan_21 = new ol.format.GeoJSON();
var features_Hiburan_21 = format_Hiburan_21.readFeatures(json_Hiburan_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hiburan_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hiburan_21.addFeatures(features_Hiburan_21);
var lyr_Hiburan_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hiburan_21,
maxResolution:3.080491276748816,
 minResolution:0.28004466152261964,

                style: style_Hiburan_21,
                popuplayertitle: 'Hiburan',
                interactive: true,
    title: 'Hiburan<br />\
    <img src="styles/legend/Hiburan_21_0.png" /> Dream Land Futsal Centre<br />\
    <img src="styles/legend/Hiburan_21_1.png" /> Dream Land Park<br />\
    <img src="styles/legend/Hiburan_21_2.png" /> Kolam Renang Tirta Alami<br />' });
var format_Industri_22 = new ol.format.GeoJSON();
var features_Industri_22 = format_Industri_22.readFeatures(json_Industri_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Industri_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Industri_22.addFeatures(features_Industri_22);
var lyr_Industri_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Industri_22,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_Industri_22,
                popuplayertitle: 'Industri',
                interactive: true,
                title: '<img src="styles/legend/Industri_22.png" /> Industri'
            });
var format_InfrastrukturFasilitasPublik_23 = new ol.format.GeoJSON();
var features_InfrastrukturFasilitasPublik_23 = format_InfrastrukturFasilitasPublik_23.readFeatures(json_InfrastrukturFasilitasPublik_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InfrastrukturFasilitasPublik_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InfrastrukturFasilitasPublik_23.addFeatures(features_InfrastrukturFasilitasPublik_23);
var lyr_InfrastrukturFasilitasPublik_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InfrastrukturFasilitasPublik_23,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_InfrastrukturFasilitasPublik_23,
                popuplayertitle: 'Infrastruktur & Fasilitas Publik',
                interactive: true,
    title: 'Infrastruktur & Fasilitas Publik<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_0.png" /> Jembatan Tajum Karangbawang<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_1.png" /> Kolam Kenang Buana Ikan<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_2.png" /> Lapangan Adisana<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_3.png" /> Makom mbah bojong sari/mbah Laban<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_4.png" /> Tanjilik sungai tajum<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_5.png" /> TPS & Budidaya Magot<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_6.png" /> TPU  & Maqom Mbah Kyai Sholeh Musthofa<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_7.png" /> TPU Sabrang Gati<br />\
    <img src="styles/legend/InfrastrukturFasilitasPublik_23_8.png" /> TPU Wlaharsari<br />' });
var format_LayananKesehatan_24 = new ol.format.GeoJSON();
var features_LayananKesehatan_24 = format_LayananKesehatan_24.readFeatures(json_LayananKesehatan_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LayananKesehatan_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LayananKesehatan_24.addFeatures(features_LayananKesehatan_24);
var lyr_LayananKesehatan_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LayananKesehatan_24,
maxResolution:3.500558269032745,
 minResolution:0.28004466152261964,

                style: style_LayananKesehatan_24,
                popuplayertitle: 'Layanan Kesehatan',
                interactive: true,
    title: 'Layanan Kesehatan<br />\
    <img src="styles/legend/LayananKesehatan_24_0.png" /> Posyandu Bu Wiwin<br />\
    <img src="styles/legend/LayananKesehatan_24_1.png" /> Posyandu Putra Jaya<br />' });
var format_LayananMasyarakat_25 = new ol.format.GeoJSON();
var features_LayananMasyarakat_25 = format_LayananMasyarakat_25.readFeatures(json_LayananMasyarakat_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LayananMasyarakat_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LayananMasyarakat_25.addFeatures(features_LayananMasyarakat_25);
var lyr_LayananMasyarakat_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LayananMasyarakat_25,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_LayananMasyarakat_25,
                popuplayertitle: 'Layanan Masyarakat',
                interactive: true,
                title: '<img src="styles/legend/LayananMasyarakat_25.png" /> Layanan Masyarakat'
            });
var format_PointAjibarangWetan_26 = new ol.format.GeoJSON();
var features_PointAjibarangWetan_26 = format_PointAjibarangWetan_26.readFeatures(json_PointAjibarangWetan_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointAjibarangWetan_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointAjibarangWetan_26.addFeatures(features_PointAjibarangWetan_26);
var lyr_PointAjibarangWetan_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointAjibarangWetan_26,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_PointAjibarangWetan_26,
                popuplayertitle: 'Point Ajibarang Wetan',
                interactive: true,
                title: '<img src="styles/legend/PointAjibarangWetan_26.png" /> Point Ajibarang Wetan'
            });
var format_Sungai_27 = new ol.format.GeoJSON();
var features_Sungai_27 = format_Sungai_27.readFeatures(json_Sungai_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_27.addFeatures(features_Sungai_27);
var lyr_Sungai_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_27, 
                style: style_Sungai_27,
                popuplayertitle: 'Sungai',
                interactive: true,
    title: 'Sungai<br />\
    <img src="styles/legend/Sungai_27_0.png" /> Kali Gede Wlaharsari - Tipar<br />\
    <img src="styles/legend/Sungai_27_1.png" /> Kali Karang Dawung<br />\
    <img src="styles/legend/Sungai_27_2.png" /> Kali Sabrang<br />\
    <img src="styles/legend/Sungai_27_3.png" /> Kali wangan Sawangan<br />\
    <img src="styles/legend/Sungai_27_4.png" /> Sungai mata air gunung<br />\
    <img src="styles/legend/Sungai_27_5.png" /> Tanjilik Sungai Tajum<br />' });
var group_Point = new ol.layer.Group({
                                layers: [lyr_RumahSaya_18,lyr_Pendidikan_19,lyr_Ibadah_20,lyr_Hiburan_21,lyr_Industri_22,lyr_InfrastrukturFasilitasPublik_23,lyr_LayananKesehatan_24,lyr_LayananMasyarakat_25,lyr_PointAjibarangWetan_26,],
                                fold: 'close',
                                title: 'Point'});
var group_Line = new ol.layer.Group({
                                layers: [lyr_LineSawangan_15,lyr_LineAjibarangWetan_16,lyr_LinePancurendang_17,],
                                fold: 'close',
                                title: 'Line'});
var group_LinePancasan = new ol.layer.Group({
                                layers: [lyr_JlRW_10,lyr_JlRT_11,lyr_JlDesa_12,lyr_JlPTSemenBima_13,lyr_JlKabupaten_14,],
                                fold: 'close',
                                title: 'Line Pancasan'});
var group_Polygon = new ol.layer.Group({
                                layers: [lyr_PointDesaSawangan_6,lyr_PointDesaPancurendang_7,lyr_PointDesaPancasan_8,lyr_PointDesaAjibarangWetan_9,],
                                fold: 'close',
                                title: 'Polygon'});
var group_WilayahDesa = new ol.layer.Group({
                                layers: [lyr_DesaSawangan_1,lyr_DesaPancurendang_2,lyr_DesaPancasan_3,lyr_DesaAjibarangWetan_4,],
                                fold: 'open',
                                title: 'Wilayah Desa'});

lyr_GoogleMaps_0.setVisible(true);lyr_DesaSawangan_1.setVisible(true);lyr_DesaPancurendang_2.setVisible(true);lyr_DesaPancasan_3.setVisible(true);lyr_DesaAjibarangWetan_4.setVisible(true);lyr_KecamatanAjibarang_5.setVisible(true);lyr_PointDesaSawangan_6.setVisible(true);lyr_PointDesaPancurendang_7.setVisible(true);lyr_PointDesaPancasan_8.setVisible(true);lyr_PointDesaAjibarangWetan_9.setVisible(true);lyr_JlRW_10.setVisible(true);lyr_JlRT_11.setVisible(true);lyr_JlDesa_12.setVisible(true);lyr_JlPTSemenBima_13.setVisible(true);lyr_JlKabupaten_14.setVisible(true);lyr_LineSawangan_15.setVisible(true);lyr_LineAjibarangWetan_16.setVisible(true);lyr_LinePancurendang_17.setVisible(true);lyr_RumahSaya_18.setVisible(true);lyr_Pendidikan_19.setVisible(true);lyr_Ibadah_20.setVisible(true);lyr_Hiburan_21.setVisible(true);lyr_Industri_22.setVisible(true);lyr_InfrastrukturFasilitasPublik_23.setVisible(true);lyr_LayananKesehatan_24.setVisible(true);lyr_LayananMasyarakat_25.setVisible(true);lyr_PointAjibarangWetan_26.setVisible(true);lyr_Sungai_27.setVisible(true);
var layersList = [lyr_GoogleMaps_0,group_WilayahDesa,lyr_KecamatanAjibarang_5,group_Polygon,group_LinePancasan,group_Line,group_Point,lyr_Sungai_27];
lyr_DesaSawangan_1.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaPancurendang_2.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaPancasan_3.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_DesaAjibarangWetan_4.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_KecamatanAjibarang_5.set('fieldAliases', {'kode_kec': 'kode_kec', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'kecamata': 'kecamata', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'fid': 'fid', 'nama': 'nama', 'label': 'label', });
lyr_PointDesaSawangan_6.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_PointDesaPancurendang_7.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_PointDesaPancasan_8.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_PointDesaAjibarangWetan_9.set('fieldAliases', {'fid': 'fid', 'ori_name': 'ori_name', 'kode_kec': 'kode_kec', 'kode_kd': 'kode_kd', 'kode_kk': 'kode_kk', 'kode_pro': 'kode_pro', 'tipe_kd': 'tipe_kd', 'kecamata': 'kecamata', 'kel_desa': 'kel_desa', 'kab_kota': 'kab_kota', 'provinsi': 'provinsi', 'jenis_kd': 'jenis_kd', 'nama': 'nama', 'label': 'label', 'JmlPend': 'JmlPend', 'LuasWil': 'LuasWil', });
lyr_JlRW_10.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlRT_11.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlDesa_12.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlPTSemenBima_13.set('fieldAliases', {'NamaJalan': 'NamaJalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_JlKabupaten_14.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'LebarJalan': 'LebarJalan', 'JenisJalan': 'JenisJalan', 'JarakJalan': 'JarakJalan', });
lyr_LineSawangan_15.set('fieldAliases', {'type': 'type', 'id': 'id', 'highway': 'highway', 'service': 'service', 'crossing': 'crossing', 'cycleway': 'cycleway', 'cycleway_l': 'cycleway_l', 'cycleway_r': 'cycleway_r', 'footway': 'footway', 'constructi': 'constructi', 'name': 'name', 'ref': 'ref', 'bridge': 'bridge', 'covered': 'covered', 'lanes': 'lanes', 'layer': 'layer', 'lit': 'lit', 'sidewalk': 'sidewalk', 'smoothness': 'smoothness', 'surface': 'surface', 'tracktype': 'tracktype', 'tunnel': 'tunnel', 'wheelchair': 'wheelchair', 'width': 'width', 'access': 'access', 'bicycle': 'bicycle', 'bus': 'bus', 'foot': 'foot', 'hgv': 'hgv', 'maxspeed': 'maxspeed', 'motor_vehi': 'motor_vehi', 'motorcycle': 'motorcycle', 'oneway': 'oneway', 'toll': 'toll', 'version': 'version', 'timestamp': 'timestamp', });
lyr_LineAjibarangWetan_16.set('fieldAliases', {'type': 'type', 'id': 'id', 'highway': 'highway', 'service': 'service', 'crossing': 'crossing', 'cycleway': 'cycleway', 'cycleway_l': 'cycleway_l', 'cycleway_r': 'cycleway_r', 'footway': 'footway', 'constructi': 'constructi', 'name': 'name', 'ref': 'ref', 'bridge': 'bridge', 'covered': 'covered', 'lanes': 'lanes', 'layer': 'layer', 'lit': 'lit', 'sidewalk': 'sidewalk', 'smoothness': 'smoothness', 'surface': 'surface', 'tracktype': 'tracktype', 'tunnel': 'tunnel', 'wheelchair': 'wheelchair', 'width': 'width', 'access': 'access', 'bicycle': 'bicycle', 'bus': 'bus', 'foot': 'foot', 'hgv': 'hgv', 'maxspeed': 'maxspeed', 'motor_vehi': 'motor_vehi', 'motorcycle': 'motorcycle', 'oneway': 'oneway', 'toll': 'toll', 'version': 'version', 'timestamp': 'timestamp', });
lyr_LinePancurendang_17.set('fieldAliases', {'type': 'type', 'id': 'id', 'highway': 'highway', 'service': 'service', 'crossing': 'crossing', 'cycleway': 'cycleway', 'cycleway_l': 'cycleway_l', 'cycleway_r': 'cycleway_r', 'footway': 'footway', 'constructi': 'constructi', 'name': 'name', 'ref': 'ref', 'bridge': 'bridge', 'covered': 'covered', 'lanes': 'lanes', 'layer': 'layer', 'lit': 'lit', 'sidewalk': 'sidewalk', 'smoothness': 'smoothness', 'surface': 'surface', 'tracktype': 'tracktype', 'tunnel': 'tunnel', 'wheelchair': 'wheelchair', 'width': 'width', 'access': 'access', 'bicycle': 'bicycle', 'bus': 'bus', 'foot': 'foot', 'hgv': 'hgv', 'maxspeed': 'maxspeed', 'motor_vehi': 'motor_vehi', 'motorcycle': 'motorcycle', 'oneway': 'oneway', 'toll': 'toll', 'version': 'version', 'timestamp': 'timestamp', });
lyr_RumahSaya_18.set('fieldAliases', {'NamaRumah': 'NamaRumah', });
lyr_Pendidikan_19.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Alamat': 'Alamat', });
lyr_Ibadah_20.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Alamat': 'Alamat', });
lyr_Hiburan_21.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Alamat': 'Alamat', });
lyr_Industri_22.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Kategori': 'Kategori', 'Alamat': 'Alamat', });
lyr_InfrastrukturFasilitasPublik_23.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Kategori': 'Kategori', 'Alamat': 'Alamat', });
lyr_LayananKesehatan_24.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Alamat': 'Alamat', });
lyr_LayananMasyarakat_25.set('fieldAliases', {'NamaTempat': 'NamaTempat', 'Alamat': 'Alamat', });
lyr_PointAjibarangWetan_26.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'natural': 'natural', 'emergency': 'emergency', 'shop': 'shop', 'religion': 'religion', 'roof_mater': 'roof_mater', 'tourism': 'tourism', 'addr_house': 'addr_house', 'amenity': 'amenity', 'pump': 'pump', 'blockage': 'blockage', 'layer': 'layer', 'staff_coun': 'staff_coun', 'railway': 'railway', 'highway': 'highway', 'health_fac': 'health_fac', 'operator': 'operator', 'surface': 'surface', 'toilets_ha': 'toilets_ha', 'opening_ho': 'opening_ho', 'name': 'name', 'depth': 'depth', 'covered': 'covered', 'health_f_1': 'health_f_1', 'denominati': 'denominati', 'beds': 'beds', 'access': 'access', 'tunnel': 'tunnel', 'access_roo': 'access_roo', 'building': 'building', 'health_f_2': 'health_f_2', 'oneway': 'oneway', 'width': 'width', 'public_tra': 'public_tra', 'operator_t': 'operator_t', 'rooms': 'rooms', 'staff_co_1': 'staff_co_1', 'water': 'water', 'parking': 'parking', 'healthcare': 'healthcare', 'bridge': 'bridge', 'medical_sy': 'medical_sy', 'aeroway': 'aeroway', 'toilets_di': 'toilets_di', 'barrier': 'barrier', 'landuse': 'landuse', 'capacity': 'capacity', 'addr_stree': 'addr_stree', 'diameter': 'diameter', 'man_made': 'man_made', 'historic': 'historic', 'building_m': 'building_m', 'status': 'status', 'smoothness': 'smoothness', 'waterway': 'waterway', });
lyr_Sungai_27.set('fieldAliases', {'NamaSungai': 'NamaSungai', 'JeniSungai': 'JeniSungai', 'Lebar': 'Lebar', 'Kedalaman': 'Kedalaman', });
lyr_DesaSawangan_1.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'Range', 'LuasWil': 'Range', });
lyr_DesaPancurendang_2.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'Range', 'LuasWil': 'Range', });
lyr_DesaPancasan_3.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_DesaAjibarangWetan_4.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'Range', 'LuasWil': 'Range', });
lyr_KecamatanAjibarang_5.set('fieldImages', {'kode_kec': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'kecamata': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'fid': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', });
lyr_PointDesaSawangan_6.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_PointDesaPancurendang_7.set('fieldImages', {'fid': '', 'ori_name': '', 'kode_kec': '', 'kode_kd': '', 'kode_kk': '', 'kode_pro': '', 'tipe_kd': '', 'kecamata': '', 'kel_desa': '', 'kab_kota': '', 'provinsi': '', 'jenis_kd': '', 'nama': '', 'label': '', 'JmlPend': '', 'LuasWil': '', });
lyr_PointDesaPancasan_8.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_PointDesaAjibarangWetan_9.set('fieldImages', {'fid': 'TextEdit', 'ori_name': 'TextEdit', 'kode_kec': 'TextEdit', 'kode_kd': 'TextEdit', 'kode_kk': 'TextEdit', 'kode_pro': 'TextEdit', 'tipe_kd': 'TextEdit', 'kecamata': 'TextEdit', 'kel_desa': 'TextEdit', 'kab_kota': 'TextEdit', 'provinsi': 'TextEdit', 'jenis_kd': 'TextEdit', 'nama': 'TextEdit', 'label': 'TextEdit', 'JmlPend': 'TextEdit', 'LuasWil': 'TextEdit', });
lyr_JlRW_10.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlRT_11.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlDesa_12.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlPTSemenBima_13.set('fieldImages', {'NamaJalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_JlKabupaten_14.set('fieldImages', {'Nama Jalan': 'TextEdit', 'LebarJalan': 'TextEdit', 'JenisJalan': 'TextEdit', 'JarakJalan': 'TextEdit', });
lyr_LineSawangan_15.set('fieldImages', {'type': 'TextEdit', 'id': 'TextEdit', 'highway': 'TextEdit', 'service': 'TextEdit', 'crossing': 'TextEdit', 'cycleway': 'TextEdit', 'cycleway_l': '', 'cycleway_r': '', 'footway': 'TextEdit', 'constructi': '', 'name': 'TextEdit', 'ref': 'TextEdit', 'bridge': 'TextEdit', 'covered': 'TextEdit', 'lanes': 'TextEdit', 'layer': 'TextEdit', 'lit': 'TextEdit', 'sidewalk': 'TextEdit', 'smoothness': 'TextEdit', 'surface': 'TextEdit', 'tracktype': 'TextEdit', 'tunnel': 'TextEdit', 'wheelchair': 'TextEdit', 'width': 'TextEdit', 'access': 'TextEdit', 'bicycle': 'TextEdit', 'bus': 'TextEdit', 'foot': 'TextEdit', 'hgv': 'TextEdit', 'maxspeed': 'TextEdit', 'motor_vehi': '', 'motorcycle': 'TextEdit', 'oneway': 'TextEdit', 'toll': 'TextEdit', 'version': 'TextEdit', 'timestamp': 'DateTime', });
lyr_LineAjibarangWetan_16.set('fieldImages', {'type': 'TextEdit', 'id': 'TextEdit', 'highway': 'TextEdit', 'service': 'TextEdit', 'crossing': 'TextEdit', 'cycleway': 'TextEdit', 'cycleway_l': 'TextEdit', 'cycleway_r': 'TextEdit', 'footway': 'TextEdit', 'constructi': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'bridge': 'TextEdit', 'covered': 'TextEdit', 'lanes': 'TextEdit', 'layer': 'TextEdit', 'lit': 'TextEdit', 'sidewalk': 'TextEdit', 'smoothness': 'TextEdit', 'surface': 'TextEdit', 'tracktype': 'TextEdit', 'tunnel': 'TextEdit', 'wheelchair': 'TextEdit', 'width': 'TextEdit', 'access': 'TextEdit', 'bicycle': 'TextEdit', 'bus': 'TextEdit', 'foot': 'TextEdit', 'hgv': 'TextEdit', 'maxspeed': 'TextEdit', 'motor_vehi': 'TextEdit', 'motorcycle': 'TextEdit', 'oneway': 'TextEdit', 'toll': 'TextEdit', 'version': 'TextEdit', 'timestamp': 'TextEdit', });
lyr_LinePancurendang_17.set('fieldImages', {'type': 'TextEdit', 'id': 'TextEdit', 'highway': 'TextEdit', 'service': 'TextEdit', 'crossing': 'TextEdit', 'cycleway': 'TextEdit', 'cycleway_l': 'TextEdit', 'cycleway_r': 'TextEdit', 'footway': 'TextEdit', 'constructi': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'bridge': 'TextEdit', 'covered': 'TextEdit', 'lanes': 'TextEdit', 'layer': 'TextEdit', 'lit': 'TextEdit', 'sidewalk': 'TextEdit', 'smoothness': 'TextEdit', 'surface': 'TextEdit', 'tracktype': 'TextEdit', 'tunnel': 'TextEdit', 'wheelchair': 'TextEdit', 'width': 'TextEdit', 'access': 'TextEdit', 'bicycle': 'TextEdit', 'bus': 'TextEdit', 'foot': 'TextEdit', 'hgv': 'TextEdit', 'maxspeed': 'TextEdit', 'motor_vehi': 'TextEdit', 'motorcycle': 'TextEdit', 'oneway': 'TextEdit', 'toll': 'TextEdit', 'version': 'TextEdit', 'timestamp': 'DateTime', });
lyr_RumahSaya_18.set('fieldImages', {'NamaRumah': 'TextEdit', });
lyr_Pendidikan_19.set('fieldImages', {'NamaTempat': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_Ibadah_20.set('fieldImages', {'NamaTempat': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_Hiburan_21.set('fieldImages', {'NamaTempat': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_Industri_22.set('fieldImages', {'NamaTempat': 'TextEdit', 'Kategori': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_InfrastrukturFasilitasPublik_23.set('fieldImages', {'NamaTempat': 'TextEdit', 'Kategori': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_LayananKesehatan_24.set('fieldImages', {'NamaTempat': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_LayananMasyarakat_25.set('fieldImages', {'NamaTempat': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointAjibarangWetan_26.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'natural': 'TextEdit', 'emergency': 'TextEdit', 'shop': 'TextEdit', 'religion': 'TextEdit', 'roof_mater': 'TextEdit', 'tourism': 'TextEdit', 'addr_house': 'TextEdit', 'amenity': 'TextEdit', 'pump': 'TextEdit', 'blockage': 'TextEdit', 'layer': 'TextEdit', 'staff_coun': 'TextEdit', 'railway': 'TextEdit', 'highway': 'TextEdit', 'health_fac': 'TextEdit', 'operator': 'TextEdit', 'surface': 'TextEdit', 'toilets_ha': 'TextEdit', 'opening_ho': 'TextEdit', 'name': 'TextEdit', 'depth': 'TextEdit', 'covered': 'TextEdit', 'health_f_1': 'TextEdit', 'denominati': 'TextEdit', 'beds': 'TextEdit', 'access': 'TextEdit', 'tunnel': 'TextEdit', 'access_roo': 'TextEdit', 'building': 'TextEdit', 'health_f_2': 'TextEdit', 'oneway': 'TextEdit', 'width': 'TextEdit', 'public_tra': 'TextEdit', 'operator_t': 'TextEdit', 'rooms': 'TextEdit', 'staff_co_1': 'TextEdit', 'water': 'TextEdit', 'parking': 'TextEdit', 'healthcare': 'TextEdit', 'bridge': 'TextEdit', 'medical_sy': 'TextEdit', 'aeroway': 'TextEdit', 'toilets_di': 'TextEdit', 'barrier': 'TextEdit', 'landuse': 'TextEdit', 'capacity': 'TextEdit', 'addr_stree': 'TextEdit', 'diameter': 'TextEdit', 'man_made': 'TextEdit', 'historic': 'TextEdit', 'building_m': 'TextEdit', 'status': 'TextEdit', 'smoothness': 'TextEdit', 'waterway': 'TextEdit', });
lyr_Sungai_27.set('fieldImages', {'NamaSungai': 'TextEdit', 'JeniSungai': 'TextEdit', 'Lebar': 'TextEdit', 'Kedalaman': 'TextEdit', });
lyr_DesaSawangan_1.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_DesaPancurendang_2.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_DesaPancasan_3.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_DesaAjibarangWetan_4.set('fieldLabels', {'fid': 'inline label - always visible', 'ori_name': 'inline label - always visible', 'kode_kec': 'inline label - always visible', 'kode_kd': 'inline label - always visible', 'kode_kk': 'inline label - always visible', 'kode_pro': 'inline label - always visible', 'tipe_kd': 'inline label - always visible', 'kecamata': 'inline label - always visible', 'kel_desa': 'inline label - always visible', 'kab_kota': 'inline label - always visible', 'provinsi': 'inline label - always visible', 'jenis_kd': 'inline label - always visible', 'nama': 'inline label - always visible', 'label': 'inline label - always visible', 'JmlPend': 'inline label - always visible', 'LuasWil': 'inline label - always visible', });
lyr_KecamatanAjibarang_5.set('fieldLabels', {'kode_kec': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'kecamata': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'fid': 'no label', 'nama': 'no label', 'label': 'no label', });
lyr_PointDesaSawangan_6.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaPancurendang_7.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaPancasan_8.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_PointDesaAjibarangWetan_9.set('fieldLabels', {'fid': 'no label', 'ori_name': 'no label', 'kode_kec': 'no label', 'kode_kd': 'no label', 'kode_kk': 'no label', 'kode_pro': 'no label', 'tipe_kd': 'no label', 'kecamata': 'no label', 'kel_desa': 'no label', 'kab_kota': 'no label', 'provinsi': 'no label', 'jenis_kd': 'no label', 'nama': 'no label', 'label': 'no label', 'JmlPend': 'no label', 'LuasWil': 'no label', });
lyr_JlRW_10.set('fieldLabels', {'Nama Jalan': 'no label', 'LebarJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlRT_11.set('fieldLabels', {'Nama Jalan': 'no label', 'LebarJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlDesa_12.set('fieldLabels', {'Nama Jalan': 'no label', 'LebarJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlPTSemenBima_13.set('fieldLabels', {'NamaJalan': 'no label', 'LebarJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', });
lyr_JlKabupaten_14.set('fieldLabels', {'Nama Jalan': 'no label', 'LebarJalan': 'no label', 'JenisJalan': 'no label', 'JarakJalan': 'no label', });
lyr_LineSawangan_15.set('fieldLabels', {'type': 'no label', 'id': 'no label', 'highway': 'no label', 'service': 'no label', 'crossing': 'no label', 'cycleway': 'no label', 'cycleway_l': 'no label', 'cycleway_r': 'no label', 'footway': 'no label', 'constructi': 'no label', 'name': 'no label', 'ref': 'no label', 'bridge': 'no label', 'covered': 'no label', 'lanes': 'no label', 'layer': 'no label', 'lit': 'no label', 'sidewalk': 'no label', 'smoothness': 'no label', 'surface': 'no label', 'tracktype': 'no label', 'tunnel': 'no label', 'wheelchair': 'no label', 'width': 'no label', 'access': 'no label', 'bicycle': 'no label', 'bus': 'no label', 'foot': 'no label', 'hgv': 'no label', 'maxspeed': 'no label', 'motor_vehi': 'no label', 'motorcycle': 'no label', 'oneway': 'no label', 'toll': 'no label', 'version': 'no label', 'timestamp': 'no label', });
lyr_LineAjibarangWetan_16.set('fieldLabels', {'type': 'no label', 'id': 'no label', 'highway': 'no label', 'service': 'no label', 'crossing': 'no label', 'cycleway': 'no label', 'cycleway_l': 'no label', 'cycleway_r': 'no label', 'footway': 'no label', 'constructi': 'no label', 'name': 'no label', 'ref': 'no label', 'bridge': 'no label', 'covered': 'no label', 'lanes': 'no label', 'layer': 'no label', 'lit': 'no label', 'sidewalk': 'no label', 'smoothness': 'no label', 'surface': 'no label', 'tracktype': 'no label', 'tunnel': 'no label', 'wheelchair': 'no label', 'width': 'no label', 'access': 'no label', 'bicycle': 'no label', 'bus': 'no label', 'foot': 'no label', 'hgv': 'no label', 'maxspeed': 'no label', 'motor_vehi': 'no label', 'motorcycle': 'no label', 'oneway': 'no label', 'toll': 'no label', 'version': 'no label', 'timestamp': 'no label', });
lyr_LinePancurendang_17.set('fieldLabels', {'type': 'no label', 'id': 'no label', 'highway': 'no label', 'service': 'no label', 'crossing': 'no label', 'cycleway': 'no label', 'cycleway_l': 'no label', 'cycleway_r': 'no label', 'footway': 'no label', 'constructi': 'no label', 'name': 'no label', 'ref': 'no label', 'bridge': 'no label', 'covered': 'no label', 'lanes': 'no label', 'layer': 'no label', 'lit': 'no label', 'sidewalk': 'no label', 'smoothness': 'no label', 'surface': 'no label', 'tracktype': 'no label', 'tunnel': 'no label', 'wheelchair': 'no label', 'width': 'no label', 'access': 'no label', 'bicycle': 'no label', 'bus': 'no label', 'foot': 'no label', 'hgv': 'no label', 'maxspeed': 'no label', 'motor_vehi': 'no label', 'motorcycle': 'no label', 'oneway': 'no label', 'toll': 'no label', 'version': 'no label', 'timestamp': 'no label', });
lyr_RumahSaya_18.set('fieldLabels', {'NamaRumah': 'no label', });
lyr_Pendidikan_19.set('fieldLabels', {'NamaTempat': 'no label', 'Alamat': 'no label', });
lyr_Ibadah_20.set('fieldLabels', {'NamaTempat': 'no label', 'Alamat': 'no label', });
lyr_Hiburan_21.set('fieldLabels', {'NamaTempat': 'no label', 'Alamat': 'no label', });
lyr_Industri_22.set('fieldLabels', {'NamaTempat': 'no label', 'Kategori': 'no label', 'Alamat': 'no label', });
lyr_InfrastrukturFasilitasPublik_23.set('fieldLabels', {'NamaTempat': 'no label', 'Kategori': 'no label', 'Alamat': 'no label', });
lyr_LayananKesehatan_24.set('fieldLabels', {'NamaTempat': 'no label', 'Alamat': 'no label', });
lyr_LayananMasyarakat_25.set('fieldLabels', {'NamaTempat': 'no label', 'Alamat': 'no label', });
lyr_PointAjibarangWetan_26.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'natural': 'no label', 'emergency': 'no label', 'shop': 'no label', 'religion': 'no label', 'roof_mater': 'no label', 'tourism': 'no label', 'addr_house': 'no label', 'amenity': 'no label', 'pump': 'no label', 'blockage': 'no label', 'layer': 'no label', 'staff_coun': 'no label', 'railway': 'no label', 'highway': 'no label', 'health_fac': 'no label', 'operator': 'no label', 'surface': 'no label', 'toilets_ha': 'no label', 'opening_ho': 'no label', 'name': 'no label', 'depth': 'no label', 'covered': 'no label', 'health_f_1': 'no label', 'denominati': 'no label', 'beds': 'no label', 'access': 'no label', 'tunnel': 'no label', 'access_roo': 'no label', 'building': 'no label', 'health_f_2': 'no label', 'oneway': 'no label', 'width': 'no label', 'public_tra': 'no label', 'operator_t': 'no label', 'rooms': 'no label', 'staff_co_1': 'no label', 'water': 'no label', 'parking': 'no label', 'healthcare': 'no label', 'bridge': 'no label', 'medical_sy': 'no label', 'aeroway': 'no label', 'toilets_di': 'no label', 'barrier': 'no label', 'landuse': 'no label', 'capacity': 'no label', 'addr_stree': 'no label', 'diameter': 'no label', 'man_made': 'no label', 'historic': 'no label', 'building_m': 'no label', 'status': 'no label', 'smoothness': 'no label', 'waterway': 'no label', });
lyr_Sungai_27.set('fieldLabels', {'NamaSungai': 'no label', 'JeniSungai': 'no label', 'Lebar': 'no label', 'Kedalaman': 'no label', });
lyr_Sungai_27.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});