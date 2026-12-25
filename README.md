# MindBridge

Sitio web de bienestar emocional con **Calma-Bot**, un asistente que hace trece preguntas breves y responde con una orientación personalizada usando la API de Gemini.

**[Ver la demo](https://proyect-mindbringe.netlify.app/)**

![Conversación con Calma-Bot](docs/calma-bot.webp)

> Es un proyecto de demostración. No reemplaza la atención de un profesional ni atiende crisis.

## Cómo funciona el asistente

1. El navegador reúne las respuestas y las envía a una función de Netlify.
2. La función valida los datos y consulta Gemini. La clave de la API nunca llega al navegador.
3. Gemini responde con un formato fijo, y el chat lo muestra como texto, nunca como HTML.

**Seguridad de las personas:** si alguien escribe que quiere hacerse daño, el chat se detiene antes de consultar la IA y muestra las líneas de ayuda de Colombia, 106 y 123.

## Mi parte

Desarrollé la interfaz y la lógica de la conversación, e integré el asistente con Gemini.

## Tecnologías

HTML, CSS y JavaScript, funciones de Netlify y API de Gemini.

| Archivo | Qué hace |
|---|---|
| `js/main.js` | Conversación y validación de respuestas |
| `js/riesgo.mjs` | Detección de señales de riesgo, compartida por el chat y la función |
| `netlify/functions/calma-bot.mjs` | Validación, límite de solicitudes y consulta a Gemini |

## Ejecutar en local

1. Crea una clave en [Google AI Studio](https://aistudio.google.com/apikey).
2. Copia `.env.example` como `.env` y agrega la clave.
3. Ejecuta:

```bash
npx netlify dev
```

## Limitaciones

El registro, el inicio de sesión y las secciones de psicólogos y servicios necesitan otra API que no está publicada, así que en la demo no cargan datos.
