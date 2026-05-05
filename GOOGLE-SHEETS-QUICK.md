# 🚀 CONFIGURACIÓ GOOGLE SHEETS - Pas a Pas Ràpid

## ⚡ Els 3 Passos Essencials

### 1️⃣ CREAR GOOGLE SHEET (1 minuto)

▶️ Ir a https://sheets.google.com
▶️ Crear fulla nova: "CalculII - Respostes"
▶️ Afegir capçaleres a la fila 1:

```
A1: Timestamp
B1: Email
C1: Problema 1 - Canvi de Coordenades
D1: Problema 1 - Fórmula del Canvi
E1: Problema 1 - Equacions de Figures
F1: Problema 1 - Intervals d'Integració
G1: Problema 1 - Resultat
... (repetir per Problema 2, 3, 4)
```

### 2️⃣ CREAR APPS SCRIPT WEBHOOK (2 minutos)

▶️ A la mateixa carpeta de Google Sheets
▶️ **Extensiones** → **Apps Script**
▶️ Copiar codi de **GOOGLE-SHEETS-SETUP.md** (seccio "PASO 2")
▶️ Guardar (Ctrl+S)
▶️ **Deploy** (botó superior drt, icon de diamant)
   - **New deployment**
   - **Web app**
   - Execute as: Tu conta
   - Who has access: **Anyone**
   - **Deploy**
▶️ **COPIAR LA URL** que apareix

Exemple URL:
```
https://script.google.com/macros/d/AKfy7QEfxWPn.../ususercontent/v/...
```

### 3️⃣ CONFIGURAR LA APP (1 minuto)

Opció A - Fàcil (Configurador Visual):
1. Obrir: `/app/configure-sheets.html`
2. Pegar la URL de Apps Script
3. Click "Test" (per verificar)
4. Click "Guardar"
5. Click "Anar a la Prova"

Opció B - Manual (Editar arxiu):
1. Obrir: `/app/app.js`
2. Linia 1: `const GOOGLE_SHEETS_URL = "PEGA_LA_URL_AQUI"`
3. Guardar i reload

---

## ✅ VERIFICACIÓ

Després de configurar:
1. Obrir localhost:8000
2. Login amb test@upc.edu
3. Completar un exercici
4. Click "Exportar Resultats"
5. Revisar que aparegui a la fulla de Google Sheets ✅

---

## 🎯 COM FUNCIONA

**Flux de dades:**
```
Estudiant entra dades
    ↓
Click "Exportar Resultats"
    ↓
App envia dades a Google Sheets (automàtic)
    ↓
App descarrega CSV/JSON (per l'estudiant)
    ↓
La fulla de Google se actualitza instantly
```

---

## 🔒 PERMISOS I PRIVACITAT

- ✅ Google Sheets és privada (només tu tens accés)
- ✅ Només s'envia l'email + respostes (sense dades personals sensibles)
- ✅ L'app funciona offline (tot es guarda localment)
- ✅ Els estudiants no saben de Google Sheets

---

## 📊 RESULTATS

Cada fila de la fulla conté:
- Email del estudiant
- Timestamp (data/hora exacta)
- Totes les 20 preguntes (5 × 4 problemes)
- Totes les respostes completes

Pots analitzar:
- Excel: Descarregar fulla com CSV
- Google Sheets: Gràfics, filtres, etc.
- Python/R: Import per a análisis estadística

---

## 🚨 SI ALGO FALLA

### "No apareixo en la fulla de Google"
- ✅ Revisar que la URL estigui correcta
- ✅ Revisar que els permisos de Apps Script siguin "Anyone"
- ✅ Obrir consola (F12) i buscar errors

### "Error 404 o 403"
- ✅ URL copiada incompletament
- ✅ Verificador que permissos Actions script siguin correctes
- ✅ Re-deploy el script

### "Google Sheets está vacío después de export"
- ✅ Revisar que exportes desde la app (no offline)
- ✅ Revisar que email sigui valid @upc.edu
- ✅ Revisar console (F12) per a errors

---

## 💡 CONSELLS

1. **Test antes de dimarts**
   - Fa un test amb email de prueba
   - Verifica que apareix a Google Sheets

2. **Compartir amb altre professor**
   - Ir a Google Sheets Settings
   - Invitar altres emails

3. **Backup automàtic**
   - Google Sheets ja es backup automàticamente
   - Opcionalment: descarregar CSV regularment

4. **Después de la prova**
   - Pots exportar tota la fulla com CSV
   - Importar a Excel per a calificacions

---

## 🎓 LISTO!

Después de estos 3 pasos (4 minutos total):
✅ Totes les respostes dels estudiants es guarden automàticament
✅ Google Sheets actualitza en temps real
✅ Pots seguir el progrés dels estudiants
✅ Fàcil exportar per a avaluació

**Próximo:** Fer push a GitHub!
