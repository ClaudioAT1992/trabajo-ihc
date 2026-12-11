# Carta Gastronómica Digital

## Cómo abrirla
1. Descomprime la carpeta y ábrela en VS Code (Archivo → Abrir carpeta).
2. Clic derecho en `index.html` → **Open with Live Server**.

En el computador la carta se ve dentro de un iPhone simulado (se ajusta al tamaño de la ventana).
Abierta desde un celular real, se ve a pantalla completa.

La primera pantalla es la bienvenida (lo que ve el cliente al escanear el QR de la mesa).
Sus fotos se cambian en la función `vistaBienvenida()` de `app.js`.

## Archivos
- `index.html` — página base.
- `styles.css` — colores, tipografías y diseño (copiados del Figma).
- `app.js` — pantallas y navegación. **Los platos se editan en el objeto `CARTA`** al inicio del archivo.
- `img/` — fotos de los platos. `pastel-choclo.svg` y `risotto.svg` son ilustraciones: para usar fotos,
  guarda la foto en `img/` y cambia la ruta `foto` del plato en `app.js` (ej. `img/pastel-choclo.jpg`).
- `fonts/` — tipografías Inter e Instrument Sans (funcionan sin internet).

## Agregar un plato
Copia uno de los platos de `principales` dentro de la categoría que quieras (`entradas`, `bebestibles`, `postres`),
cambia `id`, `nombre`, `foto`, `acompanamiento`, `ingredientes` y `perfil`, y pon la foto en `img/`.
