# 🚀 GUIA COMPLETA: Git + GitHub + Actions

## ✅ QUE ESTÁ HECHO

Tu repositorio local está 100% preparado:
- ✅ Git inicializado
- ✅ Remote configurado a GitHub
- ✅ Primer commit preparado
- ✅ Rama "main" creada
- ✅ .gitignore configurado
- ✅ GitHub Actions workflow incluido

---

## 📤 SIGUIENTE PASO: Hacer Push a GitHub

### Opción 1: Con SSH (Recomendado - Sin pedir password cada vez)

```bash
# 1. Hacer push
git push -u origin main

# Si es la primera vez, será necesario autenticar
# Sigue las instrucciones en pantalla
```

### Opción 2: Con HTTPS (Más simple)

```bash
# 1. Hacer push
git push -u origin main

# 2. Te pedirá credenciales:
# - Username: tu usuario de GitHub
# - Password: Un token personal de acceso (PAT)
#   Generar en: https://github.com/settings/tokens
```

### Si Tienes Problemas

```bash
# Verificar configuración de Git
git config --list | grep user

# Configurar usuario y email globalmente
git config --global user.name "Mon Bermejo"
git config --global user.email "tu.email@upc.edu"

# Luego hacer push
git push -u origin main
```

---

## 📋 FICHEROS CREADOS

### Principales
- ✅ `.gitignore` - Archivos a ignorar
- ✅ `.github/workflows/deploy.yml` - GitHub Actions workflow
- ✅ `README-GITHUB.md` - README para GitHub

### Ya Existentes
- ✅ Toda la aplicación web en `app/`
- ✅ Documentación completa
- ✅ Scripts de utilidad

---

## 🔄 FLUJO DE TRABAJO CON GIT

### Para Tu Día a Día

```bash
# 1. Crear una rama para cambios
git checkout -b feature/nombre-del-cambio

# 2. Hacer cambios en los archivos
# ... edita lo que necesites ...

# 3. Ver qué cambió
git status
git diff

# 4. Agregar cambios
git add .
# O agregar archivos específicos:
git add app/index.html

# 5. Hacer commit
git commit -m "Descripción breve del cambio

- Detalle 1
- Detalle 2
- Detalle 3"

# 6. Hacer push
git push origin feature/nombre-del-cambio

# 7. En GitHub → Pull Request → Merge
# O hacer merge local:
git checkout main
git merge feature/nombre-del-cambio
git push origin main
```

### Ejemplo Real: Cambiar Colors

```bash
# 1. Crear rama
git checkout -b feature/cambiar-colores

# 2. Edita app/config.json
# Cambiar: "primary": "#FF0000"

# 3. Agregar y commit
git add app/config.json
git commit -m "Cambiar color primario a rojo"

# 4. Push
git push origin feature/cambiar-colores

# 5. Merge a main
git checkout main
git merge feature/cambiar-colores
git push origin main
```

---

## 🤖 GITHUB ACTIONS (Automático)

### Qué Hace

Cada vez que hagas `git push` a `main`:
1. ✅ Valida que index.html existe
2. ✅ Valida la sintaxis de JSON
3. ✅ Verifica que todos los archivos están
4. ✅ Cuenta líneas y estadísticas
5. 📋 Mostra un reporte

### Ver Estado

1. Ir a: https://github.com/monicabermejo/calculII/actions
2. Ver logs de cada ejecución
3. Verificar que "Deploy" pase verde ✅

### Si Falla

1. Ver el log en Actions
2. Revisar el error
3. Hacer cambios localmente
4. Commit y push de nuevo

---

## 📊 REPO STATS

Después del primer push, verás:

```
calculII/
├── 18 archivos
├── ~4,500 línies de código
├── ~2,500 línies de documentación
└── ✅ 1 commit
```

---

## 🌐 GITHUB PAGES (Automático)

### Después del Primer Push

1. Ir a: https://github.com/monicabermejo/calculII
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: main
5. Folder: / (root)
6. Click "Save"

### La App Estará En

```
https://monicabermejo.github.io/calculII/app/
```

---

## 📝 COMANDOS ÚTILES

### Ver Historial
```bash
git log
git log --oneline
git log --graph --oneline --all
```

### Ver Cambios
```bash
git diff
git diff --cached
git show HEAD
```

### Deshacer Cambios
```bash
# Descartar cambios en un archivo
git checkout -- app/index.html

# Deshacer el último commit (sin perder cambios)
git reset HEAD~1

# Deshacer completamente
git reset --hard HEAD~1
```

### Actualizar Local Desde GitHub
```bash
git pull origin main
```

### Listar Ramas
```bash
git branch
git branch -a
```

---

## 🎯 CHECKLIST DE CONFIGURACIÓN

- [ ] Primer push realizado: `git push -u origin main`
- [ ] GitHub Pages habilitado en Settings
- [ ] Actions workflow ejecutándose correctamente
- [ ] URL de GitHub Pages funcionando
- [ ] .gitignore configurado
- [ ] Git user configurado

---

## 💡 BEST PRACTICES

1. **Commits frecuentes y pequeños**
   ```bash
   git commit -m "Descripción clara"
   ```

2. **Ramas para cada feature**
   ```bash
   git checkout -b feature/nombre
   ```

3. **Messages descriptivos**
   ```
   Fix: corriger error de login
   Feature: agregar teclat matemático
   Docs: actualizar README
   ```

4. **Pull antes de Push**
   ```bash
   git pull origin main
   git push origin main
   ```

---

## 🔐 SEGURIDAD

### No hacer commit de:
- ✅ Ya en `.gitignore`: .DS_Store, .env, node_modules, etc.
- 🚫 Passwords o tokens (el .gitignore contiene *.key, *.pem)
- 🚫 Archivos grandes (> 100MB)

### Verificar antes de push
```bash
git diff --stat
git status
```

---

## 📱 GITHUB MOBILE

Puedes hacer pequeños cambios directamente desde GitHub.com:
1. Ir al archivo
2. Click en el lápiz (Edit)
3. Realizar cambios
4. "Commit changes" 
5. Crear Pull Request (si quieres revisar antes)

---

## 🚀 PRÓXIMOS PASOS

**Ahora (5 minutos):**
1. ```bash
   git push -u origin main
   ```
2. Resolver cualquier error de autenticación

**Dentro de 10 minutos:**
1. Ir a: https://github.com/monicabermejo/calculII/actions
2. Ver que Actions ejecutó correctamente ✅
3. Ir a Settings → Pages
4. Habilitar GitHub Pages

**Cuando esté listo:**
1. Share URL: https://monicabermejo.github.io/calculII/app/
2. ¡Los estudiantes pueden acceder!

---

## 📞 TROUBLESHOOTING

### "fatal: Could not read from remote repository"
→ Problemas de autenticación
```bash
git config --list
# Verificar que origin está correcto
git remote -v
```

### "Permission denied (publickey)"
→ SSH no configurado, usar HTTPS
```bash
git remote set-url origin https://github.com/monicabermejo/calculII.git
```

### "nothing to commit, working tree clean"
→ Todo está sincronizado ✅

### "Your branch is ahead of 'origin/main' by 1 commit"
→ Necesitas hacer push
```bash
git push origin main
```

---

## ✨ RESULTADO FINAL

✅ Repositorio Git configurado  
✅ Remote GitHub conectado  
✅ Primer commit hecho  
✅ GitHub Actions configurado  
✅ .gitignore creado  
✅ Todo listo para push  

**Estado: LISTO PARA HACER PUSH** 🚀

---

**Próxima acción**: 
```bash
git push -u origin main
```

¡Bienvenido a GitHub! 🎉
