# Guia Ràpida d'Ús - Prova de Càlcul II

## ⚡ Inici Ràpid (< 1 minut)

### macOS / Linux
```bash
cd app
python3 -m http.server 8000
# Obrir http://localhost:8000
```

### Windows (PowerShell)
```powershell
cd app
python -m http.server 8000
# Obrir http://localhost:8000
```

### Alternativa: Executar script (macOS/Linux)
```bash
chmod +x app/start-server.sh
./app/start-server.sh
```

---

## 📋 Contingut de l'Aplicació

### 4 Exercicis Disponibles:

**Exercici 1: Geometria de la intersecció de tres circumferències**
- Integració doble: ∬_D x dx dy
- Coordenades recomanades: Polars

**Exercici 2: Paràbola i recta (y = x² i y = x + 2)**
- Càlcul d'àries
- Coordenades: Cartesianes

**Exercici 3: Paràbola i rectes diverses**
- Integrand: (x + y) dx dy
- Múltiples regions

**Exercici 4: Integració triple - Esferes**
- Integrand: y/(x² + y² + z²) dx dy dz
- Coordenades recomanades: Esfèriques

---

## 🔑 Accés a l'Aplicació

**Correu requerit**: qualquer_estudiant@upc.edu

Exemples vàlids:
- joan.perez@upc.edu
- maria.garcia@upc.edu
- estudiant.1@upc.edu

❌ No funciona:
- estudiant@gmail.com
- estudiant@upc.cat
- només "@upc.edu"

---

## ⌨️ Teclat Matemàtic Virtual

Quan facis clic en un camp de resposta, apareix un teclat amb:

📊 **Lletres Gregues**: α, β, γ, θ, π, ρ, φ, Δ
🔢 **Operadors**: ±, ×, ÷, √, ∞, ∑, ∫, ∂
2️⃣ **Exponents**: x², x³, xⁿ, x⁻¹
📍 **Índexs**: x₁, x₂, xᵢ
⚖️ **Relacions**: =, ≠, ≤, ≥, ∈, ∉, ⊂
📐 **Funcions**: sin, cos, tan, ln, log, exp

---

## 💾 Guardant les Respostes

- ✅ S'autoguarden mentre escrius
- ✅ Es guarden al navegador (no es perd si tanques)
- ⚠️ Es perden si netegies la cache del navegador

---

## 📥 Exportar els Resultats

1. Clic a "📥 Exportar Resultats" a la barra lateral
2. Triar format:
   - **JSON**: Per a processament informàtic
   - **CSV**: Per a Excel/Google Sheets

---

## 🖥️ Requisits del Sistema

- ✅ Navegador web modern (tots els actuals)
- ✅ Connexió a Internet (només per carregar la pàgina)
- ✅ 5 MB d'espai (local storage)

---

## 🌐 Desplegar Online (Professorat)

### Opció 1: GitHub Pages (Gratuït, simple)

```bash
# 1. Crear repositori "CalculII-RPA" a GitHub
# 2. Clone local
git clone https://github.com/VostroNombre/CalculII-RPA.git
cd CalculII-RPA

# 3. Copiar fitxers
cp -r /path/to/app .

# 4. Push
git add .
git commit -m "Add app"
git push

# 5. Settings > Pages > Deploy from main
# ✅ Disponible en: https://vostronombre.github.io/CalculII-RPA/app/
```

### Opció 2: Vercel (Automatitzat)

```bash
npm install -g vercel
cd app
vercel --prod
# ✅ Disponible en: https://project.vercel.app/
```

### Opció 3: Servidor Universidad (si tens accés)

```bash
scp -r app/ user@servidor:/path/to/public_html/
# ✅ Disponible en: https://servidor.upc.edu/app/
```

---

## 🐛 Solucionar Problemes Comuns

**P: "Correu no vàlid" però posa @upc.edu**
R: Assegurar-se que no té espais ni caràcters especials

**P: El teclat no apareix**
R: Fer clic dins del camp de text (textarea) i esperar 1 seg

**P: Les fórmules LaTeX no es mostren correctament**
R: Actualizar la pàgina (Ctrl+R o Cmd+R)

**P: No es guarden les respostes**
R: Comprovar que localStorage no està desactivat al navegador

**P: L'exportació no descàrrega**
R: Comprovar els permisos de descàrrega del navegador

---

## 📞 Suport

Per a problemes tècnics:
1. Obrir la consola del navegador (F12)
2. Comprovar els errors vermells
3. Copiar l'error i enviar al professor

---

## ✅ Llista de Verificació Pre-Prova

- [ ] Accés a la pàgina des del navegador
- [ ] Pots fer login amb @upc.edu
- [ ] Veus els 4 exercicis
- [ ] El teclat matemàtic funciona
- [ ] Pots guardar i exportar respostes
- [ ] Les fórmules LaTeX es mostren correctament
- [ ] Tot es veu correctament en dispositius mòbils (opcional)

---

**Última actualització**: Maig 2026
