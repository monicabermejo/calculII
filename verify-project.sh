#!/bin/bash
# Script de verificació del projecte

echo "🔍 Verificant estructura del projecte Prova Càlcul II..."
echo "======================================================"
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Variables
PROJECT_ROOT="$(cd "$(dirname "$0")" && pwd)"
APP_DIR="$PROJECT_ROOT/app"
REQUIRED_FILES=("index.html" "app.js" "styles.css" "README.md")

echo "📁 Ubicació del projecte: $PROJECT_ROOT"
echo ""

# Verificar que la carpeta app/existe
if [ -d "$APP_DIR" ]; then
    echo -e "${GREEN}✅ Carpeta 'app/' exist${NC}"
else
    echo -e "${RED}❌ Carpeta 'app/' NO existeix${NC}"
    exit 1
fi

echo ""
echo "📄 Verificant arxius necessaris:"
echo ""

all_files_exist=true

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$APP_DIR/$file" ]; then
        SIZE=$(wc -c < "$APP_DIR/$file")
        echo -e "${GREEN}✅${NC} $file ($(numfmt --to=iec-i --suffix=B $SIZE 2>/dev/null || echo $SIZE bytes))"
    else
        echo -e "${RED}❌${NC} $file - MANQUANT"
        all_files_exist=false
    fi
done

# Verificar fitxers opcionals
echo ""
echo "📦 Fitxers adicionals (opcionals):"

optional_files=("config.json" "start-server.sh")

for file in "${optional_files[@]}"; do
    if [ -f "$APP_DIR/$file" ]; then
        echo -e "${GREEN}✅${NC} $file"
    else
        echo -e "${YELLOW}⚠️${NC}  $file - No present (opcional)"
    fi
done

echo ""
echo "🔎 Verificant contingut HTML:"
echo ""

if grep -q "id=\"loginForm\"" "$APP_DIR/index.html"; then
    echo -e "${GREEN}✅${NC} Formulari de login trovado"
fi

if grep -q "problem-1" "$APP_DIR/index.html"; then
    echo -e "${GREEN}✅${NC} Exercici 1 encontrado"
fi

if grep -q "problem-4" "$APP_DIR/index.html"; then
    echo -e "${GREEN}✅${NC} Exercici 4 encontrado"
fi

if grep -q "math-input" "$APP_DIR/index.html"; then
    echo -e "${GREEN}✅${NC} Camps matemàtics encontrados"
fi

if grep -q "MathJax" "$APP_DIR/index.html"; then
    echo -e "${GREEN}✅${NC} MathJax integrado"
fi

echo ""
echo "🔎 Verificant JavaScript:"
echo ""

if grep -q "handleLogin" "$APP_DIR/app.js"; then
    echo -e "${GREEN}✅${NC} Función handleLogin encontrada"
fi

if grep -q "@upc.edu" "$APP_DIR/app.js"; then
    echo -e "${GREEN}✅${NC} Validació @upc.edu implementada"
fi

if grep -q "exportJSON\|exportCSV" "$APP_DIR/app.js"; then
    echo -e "${GREEN}✅${NC} Funcions d'exportació implementadas"
fi

if grep -q "localStorage" "$APP_DIR/app.js"; then
    echo -e "${GREEN}✅${NC} Autoguardat amb localStorage implementat"
fi

echo ""
echo "🎨 Verificant CSS:"
echo ""

if grep -q "primary-color" "$APP_DIR/styles.css"; then
    echo -e "${GREEN}✅${NC} Variables de color definidas"
fi

if grep -q "responsive" "$APP_DIR/styles.css"; then
    echo -e "${GREEN}✅${NC} Media queries (responsive) presentes"
fi

if grep -q "modal" "$APP_DIR/styles.css"; then
    echo -e "${GREEN}✅${NC} Estils modal presentes"
fi

echo ""
echo "======================================================"

if [ "$all_files_exist" = true ]; then
    echo -e "${GREEN}🎉 Verificació completada satisfactòriament!${NC}"
    echo ""
    echo "✅ L'aplicació està pronta pel desplegament."
    echo ""
    echo "Passos següents:"
    echo "1. Iniciar servidor local: cd app && python3 -m http.server 8000"
    echo "2. Provar a: http://localhost:8000"
    echo "3. Desplegar a: GitHub Pages / Vercel / Netlify"
    exit 0
else
    echo -e "${RED}❌ Alguns arxius estan mancant. Per favor, verifica.${NC}"
    exit 1
fi
