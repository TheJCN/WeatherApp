export const bounds = [[-85, -180], [85, 180]];

export const map = L.map('map', {
    center: [20, 0],
    zoomControl: false,
    zoom: 2,
    minZoom: 0,
    maxZoom: 10,
    maxBounds: bounds,
    maxBoundsViscosity: 1.0
});

const StrictTileLayer = L.TileLayer.extend({
    getTileUrl(coords) {
        const max = 2 ** coords.z;
        if (coords.x < 0 || coords.x >= max || coords.y < 0 || coords.y >= max) {
            return L.Util.emptyImageUrl;
        }
        return L.TileLayer.prototype.getTileUrl.call(this, coords);
    }
});

new StrictTileLayer('../dot-tiles/{z}/{x}/{y}.png', {
    tileSize: 256,
    maxZoom: 10,
    noWrap: true,
    bounds: bounds,
    errorTileUrl:
        'data:image/png;base64,iVBORw0KGgoAAAA...'
}).addTo(map);

export const citiesLayer = L.layerGroup().addTo(map);
