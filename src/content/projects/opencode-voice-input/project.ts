import type { Project } from "@/modules/projects/domain/project";

const repo = "https://github.com/IamAndrew25/opencode-voice-input";

export const voiceProject = {
    slug: "opencode-voice-input",
    publication: "published",
    status: "maintained",
    category: "ai",
    visual: "voice",
    order: 3,
    title: { en: "OpenCode Voice Input", es: "OpenCode Voice Input" },
    categoryLabel: { en: "AI integration · Developer tools", es: "Integración de IA · Herramientas de desarrollo" },
    headline: { en: "From spoken thought\nto a working prompt.", es: "De una idea en voz alta\na un prompt listo." },
    description: {
        en: "A voice-to-prompt workflow that connects microphone capture, silence detection and Whisper transcription directly to OpenCode.",
        es: "Un flujo de voz a prompt que conecta la captura del micrófono, la detección de silencio y la transcripción con Whisper directamente a OpenCode.",
    },
    role: { en: "Design & implementation", es: "Diseño e implementación" },
    stack: ["TypeScript", "Groq Whisper", "ffmpeg", "Node.js"],
    repository: { visibility: "public", url: repo },
    openSource: { license: "MIT", version: "1.3.1", url: `${repo}/releases/tag/v1.3.1` },
    xyz: {
        outcome: { en: "Turned microphone recordings into prompts inside OpenCode.", es: "Convertí grabaciones del micrófono en prompts dentro de OpenCode." },
        evidence: { en: "A public release, eight recording tests on two macOS versions and an integration test against Groq.", es: "Una versión pública, ocho pruebas de grabación en dos versiones de macOS y una prueba de integración contra Groq." },
        approach: { en: "Separated audio capture, speech transcription and command integration in TypeScript.", es: "Separé captura de audio, transcripción e integración del comando en TypeScript." },
    },
    stages: [
        {
            id: "capture", title: { en: "Capture", es: "Captura" }, tool: "ffmpeg · WAV",
            description: { en: "ffmpeg records the microphone selected in macOS settings as mono, 16 kHz PCM audio.", es: "ffmpeg graba el micrófono elegido en los ajustes de macOS como audio PCM mono a 16 kHz." },
            decision: { en: "Use a dedicated audio tool; keep recording orchestration separate from the transcription API.", es: "Usar una herramienta especializada en audio y separar la grabación de la API de transcripción." },
            source: `${repo}/blob/main/voice.ts`,
        },
        {
            id: "silence", title: { en: "Detect silence", es: "Detectar silencio" }, tool: "−42 dB · 4 s",
            description: { en: "The average level is measured every 100 ms. Four seconds without voice end the recording.", es: "Se mide el volumen medio cada 100 ms. Cuatro segundos sin voz detienen la grabación." },
            decision: { en: "Use average level instead of peaks, so a click or a key press does not count as speech.", es: "Usar el volumen medio en vez de los picos, para que un chasquido o una tecla no cuenten como voz." },
            source: `${repo}/blob/main/voice.ts`,
        },
        {
            id: "transcribe", title: { en: "Transcribe", es: "Transcribir" }, tool: "Groq · Whisper",
            description: { en: "A reusable transcribe(audioPath) function sends only the part with speech to whisper-large-v3 and returns the text.", es: "La función reutilizable transcribe(audioPath) envía solo la parte con voz a whisper-large-v3 y devuelve el texto." },
            decision: { en: "Keep the API boundary independent of OpenCode, wait at most 60 seconds and retry a failed connection once.", es: "Mantener la API independiente de OpenCode, esperar como máximo 60 segundos y reintentar una vez si falla la conexión." },
            source: `${repo}/blob/main/groq-stt.ts`,
        },
        {
            id: "prompt", title: { en: "Deliver prompt", es: "Entregar prompt" }, tool: "stdout → OpenCode",
            description: { en: "The /voice (English) and /voice-es (Spanish) commands pass the transcript to OpenCode. A small plugin shows on screen when it is listening or transcribing.", es: "Los comandos /voice (inglés) y /voice-es (español) entregan la transcripción a OpenCode. Un plugin pequeño muestra en pantalla cuándo está escuchando o transcribiendo." },
            decision: { en: "Use a small command interface with a clear output contract rather than coupling transcription to the editor UI.", es: "Usar una interfaz de comando pequeña con un contrato de salida claro, sin acoplar la transcripción a la interfaz del editor." },
            source: `${repo}/blob/main/setup.sh`,
        },
    ],
    evidence: [
        { title: { en: "Recording tests", es: "Pruebas de grabación" }, description: { en: "Eight cases with simulated audio run on macOS 15 and 26 with GitHub Actions. They do not cover real microphones or room noise.", es: "Ocho casos con audio simulado se ejecutan en macOS 15 y 26 con GitHub Actions. No cubren micrófonos reales ni el ruido de una habitación." }, url: `${repo}/actions` },
        { title: { en: "Source & setup", es: "Código e instalación" }, description: { en: "Recording, transcription and installation are available in the public repository.", es: "Grabación, transcripción e instalación disponibles en el repositorio público." }, url: repo },
        { title: { en: "Integration check", es: "Prueba de integración" }, description: { en: "The documented test transcribes a committed audio fixture. It needs a Groq key and network access.", es: "La prueba documentada transcribe un audio versionado. Requiere una clave de Groq y acceso a la red." }, url: `${repo}#run-the-test-suite` },
    ],
} satisfies Project;
