const path = require("path");
const fs = require("fs-extra");
const geojsonvt = require("geojson-vt");
const Piscina = require("piscina");
const config = require("./config");
const MAX_ZOOM = Math.max(...config.ZOOMS);

const COUNTRIES_FILE = path.join(__dirname, "..", "web", "data", "countries.geojson");

async function main() {
    console.time("Total Time");

    console.log("Loading GeoJSON...");
    const rawData = await fs.readJson(COUNTRIES_FILE);

    console.log("Indexing GeoJSON...");
    const tileIndex = geojsonvt(rawData, {
        maxZoom: MAX_ZOOM,
        indexMaxZoom: 5,
        extent: 4096
    });

    const piscina = new Piscina({
        filename: path.resolve(__dirname, "workers", "tile.js"),
        maxThreads: config.THREADS
    });

    const jobs = [];
    for (const z of config.ZOOMS) {
        const count = 1 << z;
        for (let x = 0; x < count; x++) {
            for (let y = 0; y < count; y++) {
                const tileData = tileIndex.getTile(z, x, y);

                jobs.push({
                    z, x, y,
                    tileFeatures: tileData ? tileData.features : null
                });
            }
        }
    }

    console.log(`Starting ${jobs.length} jobs with ${config.THREADS} threads...`);

    let completed = 0;

    const promises = jobs.map(job =>
        piscina.run(job).then(() => {
            completed++;
            if (completed % 50 === 0) {
                process.stdout.write(`\rProgress: ${completed}/${jobs.length}`);
            }
        })
    );

    await Promise.all(promises);

    console.log("\nDone!");
    console.timeEnd("Total Time");
}

main();