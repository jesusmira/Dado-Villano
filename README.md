# Villano · Contador y dado

App web instalable (PWA) para jugar en solitario: contador de turnos (Fácil 20 / Difícil 15), destino (Fácil: 5–6 / Difícil: 4–6),
dado 3D con física (Three.js + cannon-es) y aviso de «¡Haz destino ahora!» según la dificultad de destino elegida.

No necesita compilar ni instalar nada: son archivos estáticos.
Todo va incluido (librerías, fuentes e iconos), así que funciona sin conexión una vez abierta.

## Subirla a Vercel

**Opción A: desde la web**
1. Entra en vercel.com → Add New → Project.
2. Sube esta carpeta (o súbela antes a un repositorio de GitHub e impórtalo).
3. Framework Preset: **Other**. Sin comando de build. Output directory: la raíz.
4. Deploy.

**Opción B: desde la terminal**
```
npm i -g vercel
cd villano-dado
vercel --prod
```

## Instalarla en el móvil
- **Android (Chrome):** abre la dirección de Vercel → menú ⋮ → «Instalar aplicación» o «Añadir a pantalla de inicio».
- **iPhone (Safari):** botón Compartir → «Añadir a pantalla de inicio».

## Al subir cambios
Cambia `VERSION` en `sw.js` (por ejemplo `villano-v4`) para que los móviles que ya la tienen instalada descarguen la versión nueva.
Si creas un archivo nuevo, añádelo también a la lista `FILES` de `sw.js`.

## Probarla en local
Usa módulos ES, así que hay que abrirla desde un servidor (no con doble clic):
```
npx serve .
```

## Estructura
```
index.html              Punto de entrada: metadatos, CSS, import map y js/main.js
manifest.webmanifest    Nombre, colores e iconos para instalarla
sw.js                   Caché sin conexión (lista de archivos y versión)

css/
  main.css              Importa el resto de hojas en orden
  fonts.css, base.css   Fuentes, variables de color y estilos globales
  layout.css            Contenedor principal y cambio juego / fin de partida
  components/           Un archivo por componente visual

js/
  main.js               Arranque: fondo, app y service worker
  app.js                Controlador: conecta componentes, dado y reglas
  config.js             Ajustes: modos, umbral de destino, física, claves de guardado
  data/frases.js        Las 100 frases del modal de destino
  data/texts.js         Textos de la interfaz
  game/game.js          Reglas del juego (sin DOM)
  game/phraseDeck.js    Baraja de frases sin repetir, guardada en localStorage
  game/settings.js      Recuerda la última dificultad elegida
  dice/                 Dado 3D: escena Three.js, física cannon-es, caras, texturas
                        y círculo mágico bajo el dado
  audio/                Sonidos generados por código (golpes del dado y destino)
  components/           Pantalla de inicio (dificultad de turnos y destino), barra
                        superior (sonido, desplegable de dificultad y botón de salir),
                        contador, zona del dado, controles de juego, fin de partida
                        con resumen, modal y efectos de destino, diálogo de confirmación
  effects/              Textura de humo generada por código
  utils/                Ayudas de DOM, azar y almacenamiento
  pwa/                  Registro del service worker

vendor/                 Three.js 0.160, RoundedBoxGeometry y cannon-es 0.20
fonts/                  Cinzel e Inter (licencia SIL Open Font License)
icons/                  Iconos de la app
```
