# Casa Inteligente con Reconocimiento de Audio

Una aplicación web interactiva que utiliza p5.js para dibujar una casa y Teachable Machine para reconocimiento de audio. Cuando se detectan palmas, la casa cambia a estado de alarma con efectos visuales especiales.

## Características

- 🏠 **Dibujo de casa animado** usando p5.js
- 🎤 **Reconocimiento de audio** con Teachable Machine
- 🚨 **Sistema de alarma visual** que se activa con palmas
- 🎨 **Efectos visuales dinámicos** (cambio de colores, parpadeos, partículas)
- 📱 **Diseño responsivo** para diferentes dispositivos

## Archivos del Proyecto

- `index.html` - Estructura HTML principal
- `style.css` - Estilos CSS con diseño moderno
- `script.js` - Lógica JavaScript con p5.js y reconocimiento de audio

## Cómo Usar

1. **Abrir la aplicación**: Abre `index.html` en un navegador web moderno (Chrome, Firefox, Safari)

2. **Permitir acceso al micrófono**: Cuando aparezca la solicitud, permite el acceso al micrófono

3. **Iniciar reconocimiento**: Haz clic en el botón "Iniciar Reconocimiento"

4. **Interactuar**:
   - **Haz palmas** para activar la alarma de la casa
   - **Ruido de fondo** mantiene la casa en estado normal
   - **Detener** el reconocimiento cuando termines

## Estados de la Casa

### Estado Normal
- Casa con colores naturales (marrón, rojo, azul)
- Humo blanco en la chimenea
- Ambiente tranquilo

### Estado de Alarma
- Casa con colores de alerta (naranja, rojo, dorado)
- Humo rojo en la chimenea
- Efectos de parpadeo rojo
- Partículas de alarma
- Letrero "¡DETECTANDO PELIGRO!"

## Tecnologías Utilizadas

- **HTML5** - Estructura de la página
- **CSS3** - Estilos y animaciones
- **JavaScript** - Lógica de la aplicación
- **p5.js** - Librería para gráficos y animaciones
- **TensorFlow.js** - Framework de machine learning
- **Speech Commands** - Reconocimiento de comandos de voz
- **Teachable Machine** - Modelo de reconocimiento de audio personalizado

## Requisitos del Sistema

- Navegador web moderno con soporte para:
  - Web Audio API
  - Canvas API
  - TensorFlow.js
- Micrófono funcional
- Conexión a internet (para cargar las librerías)

## Notas Técnicas

- El modelo de Teachable Machine se carga desde: `https://teachablemachine.withgoogle.com/models/RbpvxOPuJ/`
- Si el modelo personalizado falla, se usa un modelo por defecto
- La aplicación requiere permisos de micrófono para funcionar
- Los efectos visuales se actualizan en tiempo real usando p5.js

## Solución de Problemas

- **No se detecta audio**: Verifica que el micrófono esté conectado y funcionando
- **Error de modelo**: La aplicación intentará usar un modelo por defecto
- **Problemas de rendimiento**: Cierra otras pestañas que puedan usar recursos del navegador

¡Disfruta interactuando con tu casa inteligente! 🏠✨
