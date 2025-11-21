Canday - Tienda de chuches (proyecto base)

Este repositorio contiene un esqueleto de proyecto Angular llamado `canday` con componentes, rutas y estilos listos para copiar/pegar en un proyecto generado con Angular CLI.

Setup rápido (PowerShell):

```powershell
cd canday
npm install
# Si tienes Angular CLI globalmente disponible puedes ejecutar:
ng serve --open
# O usar los scripts de package.json:
npm start
```

Archivos clave:
- `src/app` - Componentes y servicios
- `src/assets/productos.json` - Datos de ejemplo de productos
- `src/styles.css` - Estilos globales con colores pastel y fuente

Nota: Este esqueleto fue creado para facilitar el copiado en un proyecto creado por `ng new canday`. Asegúrate de tener Angular CLI y Node.js instalados para ejecutar el proyecto.

Instrucciones de instalación y debugging (PowerShell)

1) Abrir PowerShell y situarse en la carpeta del proyecto:

```powershell
cd C:\Users\Alumno1\Desktop\ProjectoFinal\canday
```

2) Instalar dependencias (si ya tienes package-lock.json usa npm ci):

```powershell
# Opción rápida y segura si tienes lockfile:
npm ci --prefer-offline --no-audit --progress=false

# Opción alternativa (más tolerante con peer deps):
npm install --legacy-peer-deps --no-audit --progress=false
```

3) Arrancar el servidor de desarrollo:

```powershell
npx ng serve --open
# o
# npm start
```

4) Errores comunes y soluciones rápidas:

- "Could not find the '@angular-devkit/build-angular:dev-server' builder's node package":
	- Ejecuta `npm install --legacy-peer-deps` o `npm ci` en la carpeta del proyecto para instalar `@angular-devkit/build-angular`.
- Conflictos de TypeScript / peer deps:
	- En este proyecto se fijó `typescript` a `~4.9.5` para mantener compatibilidad con Angular 16.
	- Usa `npm install --legacy-peer-deps` si `npm install` falla.
- Rendimiento lento en Windows:
	- Desactiva temporalmente el antivirus o añade la carpeta del proyecto a exclusiones.
	- Usa una unidad SSD si es posible.

5) Debugging en VSCode (errores "Cannot find module './app.component'"):

- Asegúrate de abrir la carpeta raíz `ProjectoFinal` en VSCode. He añadido un `tsconfig.json` raíz que referencia el `canday/tsconfig.json` para que el servidor de TypeScript de VSCode resuelva correctamente los módulos dentro del subdirectorio `canday`.
- Si sigues viendo errores de módulo no encontrado, reinicia el servidor de TypeScript en VSCode (Command Palette → "TypeScript: Restart TS server").

Si necesitas que ejecute la instalación o arranque del servidor aquí, dímelo y lo hago (tardará unos minutos la primera vez por descargas e instalación).

