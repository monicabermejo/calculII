# 📊 Google Sheets Integration - Setup Guía

## ⚡ Setup en 5 Minutos

### PASO 1: Crear Google Sheet

1. Anar a https://sheets.google.com
2. Click en "+ Crear full nova"
3. Nom: `CalculII - Respostes Estudiants`
4. Crear les capçaleres (Fila 1):

```
A: Timestamp
B: Email
C: Problema 1 - Canvi de Coordenades
D: Problema 1 - Fórmula del Canvi
E: Problema 1 - Equacions de Figures
F: Problema 1 - Intervals d'Integració
G: Problema 1 - Resultat
H: Problema 2 - Canvi de Coordenades
I: Problema 2 - Fórmula del Canvi
J: Problema 2 - Equacions de Figures
K: Problema 2 - Intervals d'Integració
L: Problema 2 - Resultat
M: Problema 3 - Canvi de Coordenades
N: Problema 3 - Fórmula del Canvi
O: Problema 3 - Equacions de Figures
P: Problema 3 - Intervals d'Integració
Q: Problema 3 - Resultat
R: Problema 4 - Canvi de Coordenades
S: Problema 4 - Fórmula del Canvi
T: Problema 4 - Equacions de Figures
U: Problema 4 - Intervals d'Integració
V: Problema 4 - Resultat
```

### PASO 2: Crear Apps Script

1. A la mateixa carpeta de Google Sheets
2. Menu: **Extensiones** → **Apps Script**
3. Esborrar codi per defecte
4. Copiar aquest codi:

```javascript
// Google Sheets Integration for CalculII
// Guarda respostes automàticament en la fulla de dades

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Crear fila amb totes les dades
    const row = [
      new Date().toLocaleString('ca-ES'),
      data.email,
      // Problema 1
      data.p1_cambio || '',
      data.p1_formula || '',
      data.p1_ecuaciones || '',
      data.p1_intervals || '',
      data.p1_resultat || '',
      // Problema 2
      data.p2_cambio || '',
      data.p2_formula || '',
      data.p2_ecuaciones || '',
      data.p2_intervals || '',
      data.p2_resultat || '',
      // Problema 3
      data.p3_cambio || '',
      data.p3_formula || '',
      data.p3_ecuaciones || '',
      data.p3_intervals || '',
      data.p3_resultat || '',
      // Problema 4
      data.p4_cambio || '',
      data.p4_formula || '',
      data.p4_ecuaciones || '',
      data.p4_intervals || '',
      data.p4_resultat || ''
    ];
    
    // Afegir la fila a la fulla
    sheet.appendRow(row);
    
    // Retornar OK
    return ContentService
      .createTextOutput(JSON.stringify({status: "success", message: "Dades guardades"}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(error) {
    Logger.log(error);
    return ContentService
      .createTextOutput(JSON.stringify({status: "error", message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

5. Guardar: **Ctrl+S** (o **Cmd+S**)
6. Nombre: `CalculII-Webhook`
7. Click "Deploy" (botó superior dret amb icon de diamant)
   - New deployment
   - Type: **Web app**
   - Execute as: **Tu cuenta d'usuari**
   - Who has access: **Anyone**
   - Deploy
8. **COPIAR la URL del deploy** - Necesitarla en el siguiente paso

La URL tendrá este formato:
```
https://script.google.com/macros/d/AKfy.../usercontent/v/...
```

---

## 🔧 PASO 3: Configurar la App

En el archivo `app/app.js`, reemplazar la URL al inicio del archivo:

```javascript
// ===== GOOGLE SHEETS CONFIGURATION =====
const GOOGLE_SHEETS_URL = "PEGA_LA_URL_DEL_DEPLOY_AQUI";
```

---

## ✅ LISTO!

Ahora cada vez que un estudiante hace click en "Exportar Resultats":
1. ✅ Los datos se guardan en Google Sheets
2. ✅ Se descarga el CSV localmente también
3. ✅ Todo con timestamp automático

---

## 📌 Notas Importantes

- La hoja se actualiza en **tiempo real**
- Los datos están protegidos pero accesibles solo para ti
- Puedes compartir el Sheet con otros profesores
- Los datos persisten aunque edutiantes se desconecten
- No hay límite de registros (Google Sheets aguanta millones)

---

## 🚨 Si Algo Falla

1. Verificar que la URL esté copiada correctamente
2. Ir a https://myaccount.google.com/permissions
3. Verificar que CalculII app tiene acceso
4. Re-deploy el Apps Script si cambias el código

---

## 🎓 Ya está!

La integración está lista. Solo necesitas:
1. ✅ Crear Google Sheet (5 min)
2. ✅ Apps Script (3 min)
3. ✅ Configurar URL en app.js (1 min)
4. ✅ Git push

Total: **10 minutos**

