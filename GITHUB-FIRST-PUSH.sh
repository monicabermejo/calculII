#!/bin/bash

# Script para hacer el primer push a GitHub

echo "🚀 PROVA CÀLCUL II - GitHub Push Setup"
echo "======================================"
echo ""

# Verificar que estamos en la carpeta correcta
if [ ! -d ".git" ]; then
    echo "❌ Error: No eres en la carpeta CalculII"
    exit 1
fi

# Verificar git status
echo "📊 Git Status:"
git status
echo ""

# Asking for confirmation
read -p "¿Hacer push de todo a GitHub? (y/N): " confirm
if [ "$confirm" != "y" ] && [ "$confirm" != "Y" ]; then
    echo "❌ Cancelado."
    exit 0
fi

echo ""
echo "🔄 Haciendo push a GitHub..."
echo ""

# Hacer push
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ ¡Push realizado exitosamente!"
    echo ""
    echo "📍 Tu repositorio está en:"
    echo "   https://github.com/monicabermejo/calculII"
    echo ""
    echo "🌐 GitHub Pages estará en:"
    echo "   https://monicabermejo.github.io/calculII/app/"
    echo ""
    echo "📚 Ver GitHub Actions en:"
    echo "   https://github.com/monicabermejo/calculII/actions"
else
    echo ""
    echo "❌ Error durante el push."
    echo "Soluciones:"
    echo "1. Verifica tu conexión a Internet"
    echo "2. Configura tus credenciales de GitHub"
    echo "3. Lee GIT-GITHUB-SETUP.md para más ayuda"
fi
