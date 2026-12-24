# MindBridge
MindBridge con Agente de Inteligencia Artificial <br>
<br>
Tipo de proyecto: <br>
Aplicación web / Landing page interactiva <br>
<br>
Descripción del proyecto <br>
Landing page desarrollada para un servicio de psicología, orientada a evaluar el estado emocional del usuario mediante una experiencia interactiva. El objetivo del proyecto fue ofrecer una primera aproximación digital que guiara al usuario a través de preguntas estructuradas y generara una respuesta orientativa en tiempo real. <br>
<br>
Mi aporte <br>
Desarrollé la interfaz frontend y la lógica de interacción de la landing page, integrando un agente de inteligencia artificial capaz de procesar las respuestas del usuario y generar una evaluación básica del estado de ánimo. Me enfoqué en la claridad de la experiencia, el flujo de preguntas y la correcta comunicación de resultados al usuario. <br>
<br>
Tecnologías utilizadas <br>
HTML, CSS, JavaScript, APIs REST, Integración de IA, UX/UI<br>
<br>
Resultado / Aprendizaje<br>
Este proyecto fortaleció mi experiencia en la integración de servicios inteligentes dentro de aplicaciones frontend, así como el diseño de flujos conversacionales y experiencias orientadas al usuario, combinando lógica, diseño y funcionalidad.<br>

## Cómo funciona el agente

El navegador envía las respuestas a una función de Netlify (`netlify/functions/calma-bot.mjs`), y esa función consulta Gemini. La clave de la API nunca llega al navegador.

- Valida los datos y limita las solicitudes por IP.
- Si detecta señales de riesgo, no consulta la IA: muestra las líneas de ayuda de Colombia (106 y 123).
- El contenido de la IA se inserta como texto, nunca como HTML.

### Configuración

1. Crea una clave en [Google AI Studio](https://aistudio.google.com/apikey).
2. Guárdala en Netlify como variable de entorno `GEMINI_API_KEY`.
3. Para probar en local, copia `.env.example` como `.env` y ejecuta `npx netlify dev`.
