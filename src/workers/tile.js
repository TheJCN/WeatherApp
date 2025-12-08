const { createCanvas } = require("canvas");
const fs = require("fs-extra");
const path = require("path");

const TILE_SIZE = 256;
const DOT_GAP = 10;
const DOT_RADIUS = 1.5;
const LAND_COLOR = "black";

const BORDER_SEARCH_RADIUS = DOT_GAP / 1.3;

const BORDER_COLOR = "rgba(60,60,60,0.95)";
const BORDER_RADIUS = 1.5;

const SCALE = TILE_SIZE / 4096;

module.exports = async function ({ z, x, y, tileFeatures }) {
    if (!tileFeatures) return;

    const maskCv = createCanvas(TILE_SIZE, TILE_SIZE);
    const ctx = maskCv.getContext("2d");

    function drawFeatures(features, type) {
        ctx.beginPath();
        for (const f of features) {
            for (const ring of f.geometry) {
                ctx.moveTo(ring[0][0] * SCALE, ring[0][1] * SCALE);
                for (let i = 1; i < ring.length; i++) {
                    ctx.lineTo(ring[i][0] * SCALE, ring[i][1] * SCALE);
                }
            }
        }

        if (type === 'fill') {
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
        } else if (type === 'stroke') {
            ctx.strokeStyle = "#FFFFFF";
            ctx.lineWidth = BORDER_SEARCH_RADIUS * 2;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.stroke();
        }
    }

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);
    drawFeatures(tileFeatures, 'fill');
    const landData = ctx.getImageData(0, 0, TILE_SIZE, TILE_SIZE).data;

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);
    drawFeatures(tileFeatures, 'stroke');
    const borderData = ctx.getImageData(0, 0, TILE_SIZE, TILE_SIZE).data;

    const finalCv = createCanvas(TILE_SIZE, TILE_SIZE);
    const finalCtx = finalCv.getContext("2d");

    const globalX = x * TILE_SIZE;
    const globalY = y * TILE_SIZE;
    const sx = (DOT_GAP - (globalX % DOT_GAP)) % DOT_GAP;
    const sy = (DOT_GAP - (globalY % DOT_GAP)) % DOT_GAP;

    for (let py = sy; py < TILE_SIZE; py += DOT_GAP) {
        for (let px = sx; px < TILE_SIZE; px += DOT_GAP) {
            const idx = (Math.floor(py) * TILE_SIZE + Math.floor(px)) * 4;

            const isLand = landData[idx] > 100;
            const isBorder = borderData[idx] > 100;

            if (!isLand && !isBorder) continue;

            if (isBorder) {
                finalCtx.fillStyle = BORDER_COLOR;
                finalCtx.beginPath();
                finalCtx.arc(px, py, BORDER_RADIUS, 0, Math.PI * 2);
                finalCtx.fill();
            } else {
                // Это просто суша
                finalCtx.fillStyle = LAND_COLOR;
                finalCtx.beginPath();
                finalCtx.arc(px, py, DOT_RADIUS, 0, Math.PI * 2);
                finalCtx.fill();
            }
        }
    }

    const dir = path.join("web", "dot-tiles", String(z), String(x));
    await fs.ensureDir(dir);
    const buffer = finalCv.toBuffer("image/png");
    await fs.writeFile(path.join(dir, `${y}.png`), buffer);
};