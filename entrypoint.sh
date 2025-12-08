#!/bin/sh

TILES_DIR="/app/web/dot-tiles"
SRC_SCRIPT="/app/src/main.js"

echo "📁 Checking dot-tiles folder..."

if [ ! -d "$TILES_DIR" ] || [ -z "$(ls -A $TILES_DIR)" ]; then
    echo "⚠️  dot-tiles folder missing or empty. Generating map tiles..."

    THREADS=${RENDER_THREADS:-4}

    echo "🧵 Using $THREADS threads for rendering."

    node "$SRC_SCRIPT" --threads "$THREADS"

    echo "✅ Tile generation completed."
else
    echo "👌 dot-tiles already exists — generation skipped."
fi

echo "🚀 Starting http-server..."
http-server /app/web -p 8080 -c-1
