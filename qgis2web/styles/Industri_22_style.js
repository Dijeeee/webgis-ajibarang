var size = 0;
var placement = 'point';

var style_Industri_22 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "6.5px \'Open Sans\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "#fafafa";
    var bufferWidth = 1.5;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (feature.get("NamaTempat") !== null) {
        labelText = String(feature.get("NamaTempat"));
    }
    var style = [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [24, 24],
                  scale: 0.7916666666666666,
                  anchor: [12.0, 12.0],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/factory_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];

    return style;
};
