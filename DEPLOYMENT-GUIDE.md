# 🚀 Guía de Desplegament - Prova Càlcul II

## 📋 Pre-requisits

- ✅ compte de GitHub (gratuït en github.com)
- ✅ Navegador web actualitzat
- ✅ Accés a Internet

## Opció 1: GitHub Pages (Recomanat)

### Pas 1: Crear repositori a GitHub

1. Anar a https://github.com/new
2. Nom del repositori: `CalculII-RPA` (o qualsevol altre)
3. Descripció: "Prova de Càlcul II per a UPC Terrassa"
4. Seleccionar "Public" (per tal que sigui accessible)
5. Clickar "Create repository"

### Pas 2: Clonar i pujar fitxers

```bash
# Clonar el repositori
git clone https://github.com/TU_USERNAME/CalculII-RPA.git
cd CalculII-RPA

# Copiar l'aplicació
cp -r /path/to/app .

# Hacer commit
git add .
git commit -m "Add Calcul II test application"
git push origin main
```

### Pas 3: Activar GitHub Pages

1. Anar al repositori a GitHub
2. Settings → Pages
3. Source: "Deploy from a main branch"
4. Click "Save"

### Pas 4: Accedeix a l'aplicació

L'app estarà disponible en:
```
https://TU_USERNAME.github.io/CalculII-RPA/app/
```

**Exemple real:**
```
https://prof-joan.github.io/CalculII-RPA/app/
```

---

## Opció 2: Vercel (Più fàcil, automàtic)

### Pas 1: Configurar Vercel

1. Anar a https://vercel.com
2. Clickar "Create Account" → Connect GitHub
3. Autoritzar Vercel

### Pas 2: Importar projecte

1. Clickar "New Project"
2. Seleccionar repositori de GitHub
3. Vercel detectarà automàticament que és un projecte estàtic
4. Clickar "Deploy"

### Pas 3: Obrir l'app

L'app estarà disponible en:
```
https://calcul-ii-rpa.vercel.app/app/
```

---

## Opció 3: Netlify (Molt automàtic)

### Pas 1: Conectar Netlify

1. Anar a https://app.netlify.com
2. "Connect to Git" → GitHub
3. Seleccionar el repositori
4. Clickar "Deploy site"

### Pas 2: Obrir l'app

L'app estarà disponible en:
```
https://calcul-ii-rpa.netlify.app/app/
```

---

## Opció 4: Servidor UPC (Si tens accés)

### Pas 1: Connectar per SFTP

```bash
sftp user@servidor.upc.edu
cd public_html
put -r app/
quit
```

### Pas 2: Accedeix

```
https://servidor.upc.edu/public_html/app/
```

---

## Opció 5: Servidor Local per a Demostració

### Pas 1: Initiar servidor

```bash
cd app
python3 -m http.server 8000
```

### Pas 2: En la classe

- Els estudiants accedeixen a: `http://IP_DEL_PORTATIL:8000`
- Assegurar que el portàtil i els ordinadors dels estudiants estan en la mateixa xarxa WiFi

---

## 📱 URLs Definitives per als Estudiants

**Tria la que vas a usar:**

### GitHub Pages
```
https://TU_USERNAME.github.io/CalculII-RPA/app/
```

### Vercel
```
https://calcul-ii-rpa.vercel.app/app/
```

### Netlify
```
https://calcul-ii-rpa.netlify.app/app/
```

### UPC Server
```
https://servidor.upc.edu/public_html/app/
```

---

## 🧪 Test Ràpid (Abans de la Prova)

### 1. Verificar que la pàgina carrega

Anar a la URL i assegurar que:
- ✅ Es carrega la pàgina de login
- ✅ Té el logo i explicacions
- ✅ El camp de correu es mostra

### 2. Testar el login

Introduir un correu de prova:
- ✅ `test@upc.edu` → Funciona
- ✅ `test@gmail.com` → Error (correcte)
- ✅ `test` (sense @) → Error (correcte)

### 3. Navegar pels exercicis

- ✅ Clickar els 4 botons de la barra lateral
- ✅ Cada exercici mostra el seu enunciat
- ✅ Els camps de resposta estan buits

### 4. Testar el teclat matemàtic

- ✅ Clickar en un camp de resposta
- ✅ Apareix el teclat amb símbol matemàtics
- ✅ Insertar alguns símbols
- ✅ Els símbols apareixen al camp

### 5. Testar l'exportació

- ✅ Escrivir algun text en els camps
- ✅ Clickar "Exportar Resultats"
- ✅ Descarregar en JSON o CSV
- ✅ Obrir el fitxer descarregat

---

## 🎯 Cronograma per a Dimarts

### Dilluns (dia anterior)
- [ ] Deploy a GitHub Pages / Vercel
- [ ] Test complet de l'aplicació
- [ ] Verificar amb mòbils i tablets
- [ ] Preparar la URL per enviar

### Dimarts (dia de la prova)
- [ ] 10 min: Els estudiants accedeixen
- [ ] 2-3 min: Tutorial ràpid de login
- [ ] 5 min: Demostració del teclat matemàtic
- [ ] 50 min: Prova
- [ ] 5 min: Exportar i recollir resultats

### Dimarts (escaig)
- [ ] Recopilar tots els fitxers CSV/JSON exportats
- [ ] Revisar les respostes
- [ ] Puntuar

---

## 🐛 Troubleshooting de Desplegament

### Error: "Página no encontrada"

- Assegurar que la URL termina en `/app/`
- Comprovar que els fitxers van pujar correctament
- Si és GitHub Pages, esperar 1-2 minuts després del push

### Erro: Página blanca (en blanc)

- Obrir consola (F12) i buscar errors vermells
- Comprovar que MathJax carga (cerca en Network tab)
- Assegurar que JavaScript està habilitat

### Error: Login no funciona

- Comprovar que el navegador té localStorage habilitat
- Probar amb altre navegador
- Comprovar la consola (F12) per a errors

### Error: Teclat no apareix

- Comprovar que clickes dins del camp de text
- Probar amb altre navegador
- Actualitzar la pàgina

---

## 📧 Compartir la URL amb els Estudiants

**Plantilla de email:**

```
Estimats estudiants,

A continuació, trobareu la URL per accedir a la prova de Càlcul II de dimarts vinent:

🔗 https://[LA_VOSTRA_URL]/app/

Instruccions:
1. Accediu amb el vostre correu @upc.edu
2. Completeu els 4 exercicis
3. Useu el teclat matemàtic virtual per a símbol especials
4. Exporteu els resultats en acabar

Requisits:
- Navegador web actualitzat
- Connexió a Internet

Preguntes? Contacteu-me per email.

Bon estudi!
Prof. [NOM]
```

---

## 📊 Després de la Prova

### Recopilar resultats

1. Els estudiants clickan "Exportar Resultats"
2. Tu reculls els fitxers CSV/JSON
3. Importa als Excel per avaluar

### CSV a Excel

1. Obrir Excel
2. File → Open → Seleccionar CSV
3. Els resultat es carregaran automàticament en columnes

### JSON a Python (per a análisis)

```python
import json

with open('calcul-II-responses.json') as f:
    data = json.load(f)
    
# Analizar dades
for problem, responses in data['responses'].items():
    print(f"{problem}: {responses}")
```

---

## ✅ Llista de Verificació Final

- [ ] Deploy exitoso (URL accessible)
- [ ] Login funciona amb @upc.edu
- [ ] Els 4 exercicis es mostren
- [ ] Teclat matemàtic integrado
- [ ] LaTeX renderitzado correctment
- [ ] Exportació JSON/CSV funciona
- [ ] Probar en mòbil/tablet
- [ ] Compartida la URL amb estudiants
- [ ] Servidor funcionant sense errors

---

## 🎓 Sucess!

L'aplicació està pronta. Només cal fer el deploy i compartir la URL dimarts!

Si tens problemes, consulta el README.md o la consola del navegador (F12).

**Data: 5 de Maggio de 2026**

---

## 📞 URLs Ràpides

- **GitHub**: https://github.com/new
- **Vercel**: https://vercel.com
- **Netlify**: https://netlify.com
- **Python HTTP**: `python3 -m http.server 8000`

¡Molt d'èxit amb la prova! 🎉
