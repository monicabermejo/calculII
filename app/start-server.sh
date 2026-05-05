#!/bin/bash
# Script per iniciar l'aplicació localment en macOS

echo "🎓 Prova de Càlcul II - UPC Terrassa"
echo "======================================"
echo ""
echo "Iniciament del servidor local..."
echo ""

# Anar a la carpeta app
cd "$(dirname "$0")/app" || exit

# Verificar si Python està disponible
if command -v python3 &> /dev/null; then
    echo "✅ Usant Python 3..."
    echo "📱 Accedeix a: http://localhost:8000"
    echo ""
    echo "Premeu Ctrl+C per aturar el servidor"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Usant Python 2..."
    echo "📱 Accedeix a: http://localhost:8000"
    echo ""
    echo "Premeu Ctrl+C per aturar el servidor"
    echo ""
    python -m SimpleHTTPServer 8000
elif command -v node &> /dev/null; then
    echo "✅ Usant Node.js..."
    echo "Instal·lant http-server si no està disponible..."
    npm ls -g http-server &> /dev/null || npm install -g http-server
    echo "📱 Accedeix a: http://localhost:8080"
    echo ""
    echo "Premeu Ctrl+C per aturar el servidor"
    echo ""
    http-server
else
    echo "❌ No s'ha trobat Python ni Node.js instal·lats"
    echo ""
    echo "Opcions:"
    echo "1. Instal·lar Python: https://www.python.org/downloads/"
    echo "2. Instal·lar Node.js: https://nodejs.org/"
    echo "3. Obrir index.html directament al navegador (funciona, però no es recomana)"
    exit 1
fi
