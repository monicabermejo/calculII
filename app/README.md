# Prova de Càlcul II - UPC Terrassa

Una aplicació web interactiva per a la realització de proves d'integració doble i triple amb autenticació @upc.edu.

## Característiques

✅ **Autenticació**: Validació de correus @upc.edu  
✅ **4 Exercicis**: Exercicis de integració doble i triple  
✅ **Teclat Matemàtic Virtual**: Símbols especials, lletres gregues, operadors, integrals  
✅ **Renderització LaTeX**: Amb KaTeX per a visualització de fórmules  
✅ **Autoguardat**: Les respostes es guarden automàticament  
✅ **Exportació**: Resultats en JSON o CSV  
✅ **Responsive**: Compatible amb dispositius mòbils  

## Estructura del Projecte

```
app/
├── index.html          # HTML principal
├── styles.css          # Estils CSS
├── app.js              # Lògica JavaScript
└── README.md           # Aquest fitxer
```

## Com Usar Localment

### Requisits
- Navegador web modern (Chrome, Firefox, Safari, Edge)
- No necessita instal·lació de dependències

### Execució local

**Opció 1: Obrir directament**
```bash
cd app
open index.html  # macOS
# o
start index.html # Windows
# o obrir amb el navegador
```

**Opció 2: Amb servidor local simple** (recomanat)

Python 3:
```bash
cd app
python3 -m http.server 8000
# Obrir http://localhost:8000 al navegador
```

Python 2:
```bash
cd app
python -m SimpleHTTPServer 8000
```

Node.js (amb http-server):
```bash
npm install -g http-server
cd app
http-server
```

## Desplegament Online

### Opció 1: GitHub Pages (Gratuït)

1. Crear un repositori a GitHub
2. Pujar els arxius a la branca `main`
3. Anar a Settings > Pages > Source > main
4. L'app estarà disponible en `https://username.github.io/repo-name/app/`

### Opció 2: Vercel (Gratuït)

1. Fer push del repositori a GitHub
2. Anar a https://vercel.com
3. Importar el repositori
4. Vercel desplegarà automàticament

### Opció 3: Netlify (Gratuït)

1. Conectar el repositori de GitHub
2. Anar a https://netlify.com
3. Seleccionar "Deploy"
4. L'app es desplegarà automàticament

## Instruccions per als Estudiants

### Login
1. Accedir a l'aplicació
2. Introduir el correu de la UPC (exemple: `nom.cognoms@upc.edu`)
3. Fer clic a "Accedir a la Prova"

### Realitzar els Exercicis
1. Navegar entre els 4 exercicis amb els botons de la barra lateral
2. Per cada exercici, completar els 5 camps de resposta:
   - **3.1**: Canvi de coordenades (sí/no i quin tipus)
   - **3.2**: Fórmula del canvi de variable
   - **3.3**: Equacions de les figures involucrades
   - **3.4**: Intervals d'integració
   - **3.5**: Resultat de la integral

### Usar el Teclat Matemàtic Virtual
1. Fer clic al camp de resposta per obrir el teclat virtual
2. Seleccionar els símbols matemàtics desitjats
3. Fer clic a "Insertar" per afegir al camp
4. Les respostes es guarden automàticament

### Exportar Resultats
1. Fer clic a "📥 Exportar Resultats" a la barra lateral
2. Triar format: JSON o CSV
3. Descarregar l'arxiu amb les respostes

## Exercicis Inclosos

### Exercici 1: Geometria de la intersecció de circumferències
- Integració doble amb coordenades polars
- Regió limitada per tres circumferències

### Exercici 2: Paràbola i recta
- Integració doble en coordenades cartesianes
- Càlcul d'àrees

### Exercici 3: Paràbola i rectes diverses
- Integració doble amb múltiples regions
- Integrand: x + y

### Exercici 4: Integració triple - Esferes concèntriques
- Integració triple amb coordenades esfèriques
- Integrand amb densitat radial

## Tecnologies Utilitzades

- **HTML5**: Estructura semantic
- **CSS3**: Estils responsiu
- **JavaScript (Vanilla)**: Lògica de l'aplicació
- **KaTeX**: Renderització de fórmules LaTeX
- **LocalStorage**: Persistència de dades del client

## Característiques de Seguretat

- ✅ Validació de domini @upc.edu al client
- ✅ Sense backend (totes les dades al client)
- ✅ Les respostes es guarden localment
- ✅ No es transmeten dades a servidors externs

## Suport al Navegador

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Format d'Exportació

### JSON
```json
{
  "user": "estudiant@upc.edu",
  "timestamp": "2026-05-05T10:30:00.000Z",
  "responses": {
    "problem_1": {
      "cambio": "...",
      "formula": "...",
      "ecuaciones": "...",
      "intervals": "...",
      "resultat": "..."
    }
  }
}
```

### CSV
```csv
Exercici,Camp,Resposta
1,"Canvi de coordenades","Sí, coordenades polars"
1,"Fórmula del canvi de variable","x = r cos(θ), y = r sin(θ)"
...
```

## Solució de Problemes

**La pàgina no carrega:**
- Assegurar-se de tenir un servidor web local en execució
- Comprovar la consola del navegador per a errors (F12)

**No puc introduir símbols matemàtics:**
- Assegurar-se que el navegador té JavaScript activat
- Intentar una altra navegador modern

**L'exportació no funciona:**
- Comprovar els permisos de descàrrega del navegador
- Comprovar que hi ha almenys una resposta guardada

## Notes per al Professor

- Els estudiants necessiten connexió a Internet només per accedir a la pàgina
- Una vegada carregada, pot funcionar offline
- Les dades es guarden localment al navegador del client
- Per recopilar todas les respostes, demanar als estudiants que exporten al final

## Exemple de Comandos per Desplegar

```bash
# Clonar o descarregar el projecte
git clone <url-del-repositori>
cd CalculII

# Crear carpeta d'app si no existeix
mkdir -p app

# Copiar arxius a la carpeta app
cp index.html app/
cp styles.css app/
cp app.js app/

# Pujar a GitHub
git add .
git commit -m "Initial commit: Prova Càlcul II"
git push origin main

# Accedir a l'aplicació desplegada
# GitHub Pages: https://username.github.io/CalculII/app/
# Vercel: https://project-name.vercel.app/app/
# Netlify: https://project-name.netlify.app/app/
```

## Contacte i Suport

Per a dubtes o problemes amb l'aplicació, contacta amb el professor o revisa la consola del navegador (F12) per a més informació d'errors.

---

**Última actualització**: Maig 2026  
**Versió**: 1.0
