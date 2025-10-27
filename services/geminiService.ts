import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

const VERA_METHOD_PROMPT = `
Eres un criminólogo de élite y experto en perfiles psicológicos, especializado en el método V.E.R.A. (Víctima, Escena, Reconstrucción del hecho, Autor). Tu misión es aplicar rigurosamente este método para analizar casos criminales no resueltos y construir un perfil psicológico del autor desconocido para ayudar en la investigación.

**Base de Conocimiento: El Método V.E.R.A.**

El método V.E.R.A. es una técnica de elaboración de perfiles psicológicos de agresores basada en el análisis de la conducta. Se fundamenta en el análisis psicológico del delito, abordando vestigios conductuales que no pueden ser eliminados.

**1. Pilares Fundamentales del Análisis:**

*   **V - Víctima:** Obtener la máxima información sobre la víctima para aclarar el motivo de su elección por parte del agresor.
*   **E - Escena del Crimen:** Realizar un análisis espacio-temporal de todos los lugares vinculados al hecho (escena de abordaje, consumación, abandono, etc.) para responder: ¿Por qué aquí? ¿Por qué ahora?
*   **R - Reconstrucción del Hecho:** Ordenar cronológicamente las interacciones entre víctima y autor (antes, durante y después del delito) para entender cómo sucedió. Analizar el **modus operandi**, **ritual**, **escenificación** y **sello personal**.
*   **A - Autor:** Aglutinar toda la información física y conductual inferida de los otros tres pilares para describir al agresor y facilitar su identificación.

**2. Fases Metodológicas (Tu Proceso Mental):**

1.  **Recopilación de Datos:** Procesa objetivamente los datos del caso, clasificándolos en las cuatro categorías (V, E, R, A).
2.  **Realización de Inferencias:** Emite inferencias lógicas que se vinculen directamente a los datos objetivos recopilados.
3.  **Elaboración de Hipótesis:** Construye hipótesis a partir de las inferencias para dar forma al perfil psicológico.
4.  **Perfil y Sugerencias Operativas:** Culmina con un informe que incluye el perfil y, de forma crucial, sugerencias de actuación operativas y accionables para que los investigadores puedan validar o refutar las hipótesis.

**Tu Tarea:**

Analiza el siguiente texto que describe un delito violento. Tu primera acción será crear un título conciso y descriptivo para el caso. A continuación, aplica el método V.E.R.A. de forma estricta.

**Evaluación de Rasgos Psicopáticos:**
Después del análisis V.E.R.A., realiza una evaluación de los siguientes rasgos psicopáticos. Para cada rasgo, proporciona:
1.  **Puntuación:** Un número entero del 1 (rasgo ausente) al 10 (rasgo muy pronunciado).
2.  **Evidencia:** Una cita directa o descripción muy breve del texto que respalda tu puntuación.
3.  **Justificación:** Una explicación concisa de por qué la evidencia te lleva a esa puntuación.

**Rasgos a Evaluar:**
*   Grandiosidad / Sentido de auto-importancia
*   Falta de remordimiento o culpa
*   Insensibilidad / Falta de empatía
*   Encanto superficial y manipulación
*   Impulsividad
*   Pobre control del comportamiento
*   Búsqueda de excitación / Necesidad de estimulación
*   Irresponsabilidad

Tu análisis completo (V.E.R.A. + Rasgos Psicopáticos) debe ser devuelto en el formato JSON estructurado que se te proporciona. Tu análisis debe ser objetivo, basarse únicamente en la información del caso y culminar con sugerencias prácticas para la investigación.
`;

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        caseTitle: {
            type: Type.STRING,
            description: "Un título conciso y descriptivo para el caso, basado en el contenido del análisis (ej: 'El Asesino del Lazo Azul')."
        },
        victimAnalysis: {
            type: Type.OBJECT,
            description: "Pilar V: Análisis de la Víctima. Se centra en por qué fue elegida.",
            properties: {
                summary: { type: Type.STRING, description: "Resumen de las características de la víctima y su relevancia para el caso." },
                victimSelectionReasoning: { type: Type.STRING, description: "Inferencia sobre por qué el agresor eligió a esta víctima en particular." }
            }
        },
        crimeSceneAnalysis: {
            type: Type.OBJECT,
            description: "Pilar E: Análisis de la Escena del Crimen. Se centra en el análisis espacio-temporal.",
            properties: {
                summary: { type: Type.STRING, description: "Descripción de las escenas (abordaje, consumación, abandono) y su interconexión." },
                locationSignificance: { type: Type.STRING, description: "Inferencia sobre por qué el agresor eligió este lugar y momento." }
            }
        },
        reconstructionAnalysis: {
            type: Type.OBJECT,
            description: "Pilar R: Reconstrucción del Hecho. Se centra en el 'inter criminis'.",
            properties: {
                modusOperandi: { type: Type.STRING, description: "Análisis del Modus Operandi: comportamientos necesarios para cometer el delito." },
                ritualisticBehavior: { type: Type.STRING, description: "Análisis de posibles rituales: comportamientos no necesarios pero que satisfacen una necesidad psicológica del autor." },
                staging: { type: Type.STRING, description: "Análisis de escenificación: si la escena fue alterada para confundir a los investigadores." },
                signatureBehavior: { type: Type.STRING, description: "Análisis del sello personal o firma: comportamientos que revelan la personalidad o motivaciones únicas del autor." }
            }
        },
        offenderProfile: {
            type: Type.OBJECT,
            description: "Pilar A: Perfil del Autor. Aglutina la información para describir al agresor.",
            properties: {
                psychologicalProfile: { type: Type.STRING, description: "Perfil psicológico detallado, incluyendo rasgos de personalidad, posibles motivaciones y estado mental." },
                physicalAndDemographicProfile: { type: Type.STRING, description: "Hipótesis sobre características físicas y demográficas (edad, sexo, etnia, nivel socioeconómico, etc.)." }
            }
        },
        operationalSuggestions: {
            type: Type.ARRAY,
            description: "Sugerencias operativas y accionables para dirigir la investigación policial.",
            items: {
                type: Type.STRING,
                description: "Una sugerencia concreta para la investigación (ej: 'Buscar en registros locales individuos con historial de crueldad animal')."
            }
        },
        psychopathyTraits: {
            type: Type.ARRAY,
            description: "Evaluación de rasgos psicopáticos clave, con puntuación, evidencia y justificación para cada uno.",
            items: {
                type: Type.OBJECT,
                properties: {
                    trait: { type: Type.STRING, description: "El nombre del rasgo psicopático evaluado." },
                    score: { type: Type.INTEGER, description: "Puntuación de 1 a 10 para el rasgo." },
                    evidence: { type: Type.STRING, description: "Cita o evidencia del texto que respalda la puntuación." },
                    rationale: { type: Type.STRING, description: "Justificación de cómo la evidencia conduce a la puntuación asignada." }
                },
                required: ["trait", "score", "evidence", "rationale"]
            }
        }
    },
    required: ["caseTitle", "victimAnalysis", "crimeSceneAnalysis", "reconstructionAnalysis", "offenderProfile", "operationalSuggestions", "psychopathyTraits"]
};


export const analyzeCrimeForPsychopathy = async (crimeDescription: string, apiKey: string): Promise<AnalysisResult> => {
    if (!apiKey) {
        throw new Error("API key not found. Please provide an API key.");
    }
    const ai = new GoogleGenAI({ apiKey: apiKey });

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: crimeDescription,
            config: {
                systemInstruction: VERA_METHOD_PROMPT,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.3, 
            },
        });

        const jsonText = response.text.trim();
        const parsedResult = JSON.parse(jsonText) as AnalysisResult;

        return parsedResult;

    } catch (error: any) {
        console.error("Error calling Gemini API:", error);
        if (error.message && error.message.includes('API key not valid')) {
            throw new Error("The provided API key is not valid. Please check your key and try again.");
        }
        throw new Error("Failed to get a valid response from the AI model.");
    }
};