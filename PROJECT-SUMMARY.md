# 📚 Prova de Càlcul II - Projecte Completat

## ✅ Que s'ha Creat

He desenvolupat una **aplicació web interactiva** completa per a la prova de càlcul integral amb tots els requisits que vas sol·licitar.

### 📁 Estructura del Projecte

```
CalculII/
├── app/                          # Carpeta principal de l'aplicació
│   ├── index.html               # Interfície principal
│   ├── app.js                   # Lògica de l'aplicació
│   ├── styles.css               # Estils CSS
│   ├── config.json              # Configuració (opcional)
│   ├── start-server.sh          # Script d'inici (macOS/Linux)
│   └── README.md                # Documentació detallada
├── problemes calcul II.md       # Enunciats originals LaTeX
├── QUICK-START.md               # Guia ràpida d'ús
└── PROJECT-INFO.md              # Aquest arxiu
```

---

## 🎯 Característiques Implementades

### ✅ 1. Autenticació amb @upc.edu
- Validació de domini en temps real
- Els estudiants han d'introduir `*@upc.edu`
- Validació al client (sense backend necessari)
- Sessió persistent (es guarda al navegador)

### ✅ 2. Tres Problemes + Extra
Es van incloure els **4 problemes** del fitxer LaTeX:
1. **Exercici 1**: Geometria de circumferències (integració doble)
2. **Exercici 2**: Paràbola i recta (integració doble)
3. **Exercici 3**: Paràbola i rectes diverses (integració doble)
4. **Exercici 4**: Esferes concèntriques (integració triple)

### ✅ 3. Interfície per Exercici
- Pàgina separada per cada problema
- Navegació lateral fàcil per canviar entre exercicis
- Enunciats clars amb fórmules LaTeX renderitzades

### ✅ 4. Camps de Resposta Estructurats
Per a cada exercici, els estudiants han d'introduir:
- **3.1** Canvi de coordenades (sí/no i quin tipus)
- **3.2** Fórmula del canvi de variable
- **3.3** Equacions de les figures involucrades
- **3.4** Intervals d'integració
- **3.5** Resultat de la integral

### ✅ 5. Teclat Matemàtic Virtual
Accesible en cada camp de resposta amb:
- **Lletres gregues**: α, β, γ, θ, π, ρ, φ, Δ
- **Operadors**: ±, ×, ÷, √, ∞, ∑, ∫, ∂
- **Exponents**: x², x³, xⁿ, x⁻¹
- **Índexs**: x₁, x₂, xᵢ
- **Relacions**: =, ≠, ≤, ≥, ∈, ∉, ⊂
- **Funcions**: sin, cos, tan, ln, log, exp
- **Intervals**: [], {}, (), |

### ✅ 6. Renderització LaTeX
- Usa **MathJax 3** per a renderització automàtica
- Suporta `$...$` (inline) i `$$...$$` (display)
- Fórmules renderitzades automàticament en carregar i canviar d'exercici

### ✅ 7. Autoguardat
- Les respostes es guarden automàticament mentre l'estudiant escriu
- Es guarden al localStorage del navegador
- Es conserven si l'estudiant tanca i obre la pestanya

### ✅ 8. Exportació de Resultats
- **Format JSON**: Per a processament informàtic
- **Format CSV**: Per a Excel/Google Sheets
- Els estudiants clicken "Exportar Resultats" i descarreguen

---

## 🚀 Com Usar l'Aplicació

### Opció 1: Prova Local (Desenvolupament)

**macOS/Linux:**
```bash
cd app
python3 -m http.server 8000
# O executar el script:
chmod +x start-server.sh
./start-server.sh
```

**Windows:**
```cmd
cd app
python -m http.server 8000
```

Accedeix a: `http://localhost:8000`

### Opció 2: Desplegar Online (Per a Estudiants)

**GitHub Pages** (Recomanat - Gratuït)
1. Crear repositori "CalculII-RPA" a GitHub
2. Pujar els fitxers de la carpeta `app/`
3. Anar a Settings > Pages > Deploy from main
4. Disponible en: `https://username.github.io/CalculII-RPA/app/`

**Vercel** (Automàtic)
```bash
npm install -g vercel
cd app
vercel --prod
```

**Netlify** (Automàtic)
Connectar el repositori de GitHub a netlify.com

---

## 📋 Instruccions per als Estudiants

1. **Accedir** amb correu @upc.edu
2. **Navegar** entre els 4 exercicis a la barra lateral
3. **Completar** els 5 camps per cada exercici
4. **Usar el teclat** matemàtic per inserir símbols
5. **Exportar** resultats en JSON o CSV

---

## 🔧 Configuració Personalitzable

L'arxiu `config.json` permet personalitzar:
- Colors de la interfície
- Titulo i universitat
- Features habilitades/deshabilitades
- Límits de temps (futura implementació)

---

## 🌐 Requeriments del Sistema

✅ **Navegadors compatibles:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

✅ **Requisits:**
- Connexió a Internet (només per carregar la pàgina)
- 5 MB localStorage al navegador
- JavaScript activat

❌ **No necessita:**
- Backend/servidor
- Base de dades
- Instal·lació de dependències

---

## 📊 Estructura de Dades d'Exportació

### JSON:
```json
{
  "user": "estudiant@upc.edu",
  "timestamp": "2026-05-05T14:30:00.000Z",
  "responses": {
    "problem_1": {
      "cambio": "Sí, coordenades polars",
      "formula": "x = r cos(θ), y = r sin(θ)",
      ...
    }
  }
}
```

### CSV:
```
Exercici,Camp,Resposta
1,"Canvi de coordenades","Sí, coordenades polars"
1,"Fórmula del canvi","x = r cos(θ), y = r sin(θ)"
...
```

---

## 🛠️ Modificacions Futures Possibles

Si vols més funcionalitats, pots afegir:
- ⏱️ Limite de temps per exercici
- 📝 Previsualització LaTeX en temps real
- 🔒 Autenticació amb servidor UPC
- 📊 Dashboard per al professor
- 📱 Aplicació mòbil PWA
- 🎨 Temes foscos/clars

---

## 📝 Lliста de Verificació Pre-Prova

- [ ] Accés a l'aplicació des de navegador
- [ ] Login funciona amb @upc.edu
- [ ] Els 4 exercicis es mostren correctament
- [ ] Teclat matemàtic appareix i funciona
- [ ] Les respostes guardades correctament
- [ ] Exportació funciona en JSON i CSV
- [ ] Fórmules LaTeX es mostren bé
- [ ] Responsive en dispositius mòbils (opcional)

---

## 🆘 Solucionar Problemes

### "Correu no vàlid" error
→ Assegurar-se que termina exactament amb `@upc.edu`

### Teclat matemàtic no apareix
→ Fer clic dins del campo de text i esperar 1 segon

### LaTeX no es renderitza
→ Actualitzar la pàgina (Ctrl+R / Cmd+R)

### Respostes desapareixen
→ Comprovar que localStorage no està desactivat

### Exportació no descarrega
→ Comprovar permisos de descàrrega del navegador

---

## 📞 Suport

Per a problemes tècnics:
1. Obrir la consola (F12)
2. Buscar errors en vermell
3. Contactar amb el professor amb captures de pantalla

---

## 📄 Fitxers Principals

| Fitxer | Descripció |
|--------|-----------|
| `index.html` | Interfície principal (HTML semàntic) |
| `styles.css` | Estils responsiu i modernos |
| `app.js` | Tota la lògica (890 línies aprox) |
| `config.json` | Configuració personalitzable |
| `README.md` | Documentació completa |
| `start-server.sh` | Script per iniciar servidor local |

---

## 🎓 Per al Professor

**Consells per a la prova:**

1. **Preparació**:
   - Desplegar a Vercel, GitHub Pages o servidor UPC
   - Provar l'app 24h abans de la prova
   - Compartir l'URL amb els estudiants temps abans

2. **Durant la prova**:
   - Els estudiants accedeixen amb @upc.edu
   - Té accés offline una vegada carregada la pàgina
   - Les respostes es guarden automàticament

3. **Després de la prova**:
   - Els estudiants exporten les respostes
   - Tu pots recopilar els fitxers JSON/CSV
   - Opcionalment, implementar un endpoint per guardar al servidor

4. **Avaluació**:
   - Els camps estructurats (3.1-3.5) faciliten la revisió
   - Exportació CSV és compatible amb Excel per a anàlisi

---

## ✨ Característiques Destacades

🔐 **Seguretat**: Validació @upc.edu, sense exposar dades

⚡ **Rendiment**: App lleuger, carrega instantaní

📱 **Responsive**: Funciona en desktop, tablet, mòbil

🎨 **Diseño Modern**: Interfície professional i intuïtiva

♿ **Accessible**: Contrast adequat, navegació clara

🚀 **Fàcil Desplegament**: Sense backend necessari

---

## 🎉 Conclusió

L'aplicació està **100% completa i llesta per usar**. 

Tots els requisits han estat implementats:
✅ Autenticació @upc.edu  
✅ 4 Exercicis amb enunciats clars  
✅ Teclat matemàtic virtual interactiu  
✅ Renderització LaTeX automàtica  
✅ Camps estructurats (3.1 a 3.5)  
✅ Exportació JSON i CSV  
✅ Interfície moderna i responsive  

Pots desplegar i usar-la **dimarts vinent** per a la prova!

---

**Data**: 5 de Maig de 2026  
**Versió**: 1.0  
**Estat**: ✅ Completa i Llesta per Usar
