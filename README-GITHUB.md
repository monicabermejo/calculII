# 🎓 Prova Interactiva de Càlcul II - UPC Terrassa

[![Deploy to GitHub Pages](https://github.com/monicabermejo/calculII/actions/workflows/deploy.yml/badge.svg)](https://github.com/monicabermejo/calculII/actions)

Una aplicació web interactiva per a la realització de proves d'integració doble i triple amb autenticació @upc.edu.

## ✨ Característiques

- ✅ **Autenticació UPC**: Validació automàtica de correus @upc.edu
- ✅ **4 Exercicis**: Integrals dobles i triples amb enunciats clars
- ✅ **Teclat Virtual**: 40+ símbol matemàtics (lletres gregues, operadors, funció)
- ✅ **LaTeX Renderitzat**: Fórmules beautifuls amb MathJax
- ✅ **Autoguardat**: Les respostes es guarden automàticament
- ✅ **Exportació**: JSON i CSV per a fàcil anàlisi
- ✅ **Responsive**: Compatible amb desktop, tablet i mòbil
- ✅ **Sense Backend**: Tot corre al navegador

## 🚀 Inici Ràpid

### Requisits
- Python 3 (per servidor local)
- Navegador web modern (Chrome, Firefox, Safari, Edge)

### Execució Local

```bash
# Clonar repositori
git clone https://github.com/monicabermejo/calculII.git
cd calculII

# Iniciar servidor
cd app
python3 -m http.server 8000

# Obrir navegador
open http://localhost:8000
```

### Accés Web
**GitHub Pages**: https://monicabermejo.github.io/calculII/app/

## 📁 Estructura del Projecte

```
calculII/
├── app/                          # Aplicació principal
│   ├── index.html               # Interfície (357 línies)
│   ├── app.js                   # Lògica JavaScript (393 línies)
│   ├── styles.css               # Estils CSS (604 línies)
│   ├── config.json              # Configuració
│   ├── start-server.sh          # Script d'inici
│   └── README.md                # Doc tècnica
│
├── .github/workflows/           # GitHub Actions
│   └── deploy.yml               # Auto-validation & deploy
│
├── 📚 Documentació Principal
│   ├── START-HERE.md            # Comença aquí
│   ├── QUICK-START.md           # Inici ràpid
│   ├── DEPLOYMENT-GUIDE.md      # Guia desplegament
│   ├── PROJECT-SUMMARY.md       # Característiques
│   └── README.md                # Explicació general
│
└── .gitignore                   # Git configuration

```

## 🎯 Els 4 Exercicis

### 1. Geometria de Circumferències
- **Tipus**: Integral doble
- **Fórmula**: ∬_D x dx dy
- **Coordenades**: Polars (recomanades)

### 2. Paràbola i Recta
- **Tipus**: Integral doble
- **Fórmula**: ∬_D dA (càlcul d'àrees)
- **Coordenades**: Cartesianes

### 3. Paràbola i Rectes Diverses
- **Tipus**: Integral doble
- **Fórmula**: ∬_D (x + y) dx dy
- **Coordenades**: Cartesianes

### 4. Esferes Concèntriques
- **Tipus**: Integral triple
- **Fórmula**: ∭_D y/(x² + y² + z²) dx dy dz
- **Coordenades**: Esfèriques (recomanades)

## 👥 Com usar-ho

### Per Estudiants
1. Accedir a https://monicabermejo.github.io/calculII/app/
2. Entra amb el teu correu @upc.edu
3. Completa els 5 camps per cada exercici:
   - 3.1: Canvi de coordenades
   - 3.2: Fórmula del canvi de variable
   - 3.3: Equacions de les figures
   - 3.4: Intervals d'integració
   - 3.5: Resultat de la integral
4. Exporta els resultats en finalitzar

### Per Professors
1. Clonar aquest repositori
2. Personalitzar enunciats si necessari (veure `app/README.md`)
3. Fer commit i push
4. GitHub Pages es deplojarà automàticament

## 🔄 Contribuir / Fer Canvis

### Clonar i Preparar
```bash
git clone https://github.com/monicabermejo/calculII.git
cd calculII
```

### Fer Canvis
```bash
# Crear branca per a canvis
git checkout -b feature/nom-del-canvi

# Editar arxius
# ...

# Faire commit
git add .
git commit -m "Descripció dels canvis"

# Pujar branca
git push origin feature/nom-del-canvi
```

### Fusionar a Main
```bash
# Crear Pull Request a GitHub
# O merger directament:
git checkout main
git merge feature/nom-del-canvi
git push origin main
```

## 🚀 GitHub Actions

Cada vegada que fas `git push` a `main`:
1. ✅ Valida la estructura HTML
2. ✅ Valida el JSON de configuració
3. ✅ Comprova que els arxius crítics existixen
4. ✅ Mostra estadístiques del projecte
5. 🔄 Desplegua automàticament a GitHub Pages

Veure estat: https://github.com/monicabermejo/calculII/actions

## 📋 Arxius Importants

| Arxiu | Descripció | Línies |
|-------|-----------|--------|
| `app/index.html` | Interfície web | 357 |
| `app/app.js` | Lògica JavaScript | 393 |
| `app/styles.css` | Estils CSS | 604 |
| `app/config.json` | Configuració | 27 |
| `START-HERE.md` | Guia d'inici | 159 |
| `QUICK-START.md` | Inici ràpid | 132 |

## 🛠️ Personalització

### Canviar Colors
Editar `app/config.json`:
```json
"colors": {
  "primary": "#003366",
  "secondary": "#0066cc"
}
```

### Canviar Enunciats
Editar els textos dins els elements `<section id="problem-X">` a `app/index.html`

### Afegir Més Exercicis
1. Copiar una secció `<section id="problem-X">`
2. Cambiar l'ID i els camps
3. Afegir nova entrada a `problems` array a `app.js`

## 📊 Estadístiques

- **Total código**: ~1,400 línies
- **Tamaño app**: 100 KB
- **Temps carrega**: < 2 segundos
- **Exercises**: 4
- **Campos totals**: 20
- **Símbol matemàtics**: 40+

## 🔐 Seguretat

- ✅ Validació @upc.edu al client
- ✅ Sense backend (app pura)
- ✅ Dades locals (localStorage)
- ✅ Sense cloud dependencies
- ✅ Sense exposició de credencials

## 🌐 Compatibilitat

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

## 📞 Suport

Per a ajuda o suggeriments:
1. Obrir una [Issue](https://github.com/monicabermejo/calculII/issues)
2. Crear una [Pull Request](https://github.com/monicabermejo/calculII/pulls)
3. Contactar amb el professor

## 📝 Llicència

Projecte per a ús acadèmic a la UPC Terrassa.

## 🙌 Crèdits

Desenvolupat per: Professora de Matemàtiques - UPC Terrassa
Data: 5 de Maggio de 2026
Versió: 1.0

---

**Status**: ✅ Completat i testat  
**Última actualització**: 5 de Maggio de 2026  
**GitHub Pages**: https://monicabermejo.github.io/calculII/app/
