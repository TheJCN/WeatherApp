const { createCanvas } = require("canvas");
const fs = require("fs-extra");
const path = require("path");

const TILE_SIZE = 256;
const DOT_GAP = 10;
const DOT_RADIUS = 1.5;
const LAND_COLOR = "black";

// Граница
const BORDER_DIST_PX = 3; // Радиус поиска
const BORDER_COLOR = "rgba(60,60,60,0.95)";
const BORDER_RADIUS = 1.5;

// geojson-vt использует extent 4096, а у нас картинка 256.
// Коэффициент масштабирования:
const SCALE = TILE_SIZE / 4096;


module.exports = async function ({ z, x, y, tileFeatures }) {
    // Если нет данных (океан), создаем пустую папку/файл и выходим
    // Или можно вообще ничего не создавать
    if (!tileFeatures) return;

    // --- ЭТАП 1: Рисуем МАСКИ (Land и Border) ---
    // Нам нужен один канвас для анализа геометрии
    const maskCv = createCanvas(TILE_SIZE, TILE_SIZE);
    const ctx = maskCv.getContext("2d");

    // Функция для отрисовки путей из geojson-vt
    function drawFeatures(features, type) {
        ctx.beginPath();
        for (const f of features) {
            // geojson-vt возвращает geometry: [ [ [x,y], [x,y] ... ] ... ]
            // Координаты уже локальные (0-4096)
            for (const ring of f.geometry) {
                // Переводим первую точку
                ctx.moveTo(ring[0][0] * SCALE, ring[0][1] * SCALE);
                for (let i = 1; i < ring.length; i++) {
                    ctx.lineTo(ring[i][0] * SCALE, ring[i][1] * SCALE);
                }
            }
        }

        if (type === 'fill') {
            ctx.fillStyle = "#FFFFFF"; // Белый = суша
            ctx.fill();
        } else if (type === 'stroke') {
            ctx.strokeStyle = "#FFFFFF"; // Белый = граница
            // Ширина линии = 2 * радиус поиска.
            // Если точка попадет в линию, значит она "близко" к границе.
            ctx.lineWidth = BORDER_DIST_PX * 2;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.stroke();
        }
    }

    // 1.1 Получаем маску суши
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE); // Фон черный
    drawFeatures(tileFeatures, 'fill');
    const landData = ctx.getImageData(0, 0, TILE_SIZE, TILE_SIZE).data;

    // 1.2 Получаем маску границ (очищаем и рисуем только обводку)
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);
    drawFeatures(tileFeatures, 'stroke');
    const borderData = ctx.getImageData(0, 0, TILE_SIZE, TILE_SIZE).data;


    // --- ЭТАП 2: Рисуем финальные точки ---
    const finalCv = createCanvas(TILE_SIZE, TILE_SIZE);
    const finalCtx = finalCv.getContext("2d");

    // Вычисляем смещение сетки точек (чтобы сетка была непрерывной между тайлами)
    const globalX = x * TILE_SIZE;
    const globalY = y * TILE_SIZE;
    const sx = (DOT_GAP - (globalX % DOT_GAP)) % DOT_GAP;
    const sy = (DOT_GAP - (globalY % DOT_GAP)) % DOT_GAP;

    for (let py = sy; py < TILE_SIZE; py += DOT_GAP) {
        for (let px = sx; px < TILE_SIZE; px += DOT_GAP) {

            // Индекс пикселя в массиве (RGBA)
            const idx = (Math.floor(py) * TILE_SIZE + Math.floor(px)) * 4;

            // Проверка суши (Red канал > 128, т.к. мы рисовали белым)
            const isLand = landData[idx] > 100;
            if (!isLand) continue;

            // Проверка границы
            const isBorder = borderData[idx] > 100;

            finalCtx.fillStyle = isBorder ? BORDER_COLOR : LAND_COLOR;
            const r = isBorder ? BORDER_RADIUS : DOT_RADIUS;

            finalCtx.beginPath();
            finalCtx.arc(px, py, r, 0, Math.PI * 2);
            finalCtx.fill();
        }
    }

    // --- ЭТАП 3: Сохранение ---
    const dir = path.join("dot-tiles", String(z), String(x));
    await fs.ensureDir(dir);

    // Используем буфер напрямую
    const buffer = finalCv.toBuffer("image/png");
    await fs.writeFile(path.join(dir, `${y}.png`), buffer);
};