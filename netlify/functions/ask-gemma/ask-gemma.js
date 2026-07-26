export const handler = async (event, context) => {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Método no permitido" })
        };
    }

    try {
        const { sourceLang, targetLang, queryType, text } = JSON.parse(event.body);
        const apiKey = process.env.GEMMA_API_KEY;

        if (!apiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: "Falta la API Key en las variables de entorno del servidor" })
            };
        }

        let systemPrompt = "Eres un tutor de idiomas de inteligencia artificial integrado en un sistema RPG de gamificación de aprendizaje. Tu única tarea es analizar las entradas pedagógicas del estudiante y responder estrictamente con un objeto JSON plano que cumpla exactamente con la estructura solicitada, sin textos introductorios, bloques de formato ni aclaraciones tipográficas adicionales fuera del JSON.";

        let userPrompt = "Analiza detalladamente la consulta bajo estos parámetros:\n" +
            "- Idioma de partida (nativo): " + sourceLang + "\n" +
            "- Idioma objetivo (estudio): " + targetLang + "\n" +
            "- Tipo de módulo/consulta: " + queryType + "\n" +
            "- Contenido proporcionado por el usuario: " + text + "\n\n";

        if (queryType === "vocabulario") {
            userPrompt += "Genera un objeto JSON que use exactamente este esquema:\n" +
                "{\n" +
                '  "palabra": "La palabra analizada tal como se escribe en el idioma objetivo",\n' +
                '  "categoria": "La categoría gramatical a la que pertenece la palabra en el idioma objetivo (la categoría también debe estar escrita en el idioma objetivo)",\n' +
                '  "significado": "Definición clara y contextualizada escrita en el idioma objetivo",\n' +
                '  "ejemplo": "Una oración de ejemplo natural y práctica usando la palabra en el idioma objetivo",\n' +
                '  "traduccion": "Traducción literal o explicación precisa del sentido en el idioma de partida",\n' +
                '  "pronunciacion": "Transcripción fonética adaptada de forma intuitiva para que un hablante nativo de ' + sourceLang + ' pueda leerla e imitar el sonido correcto"\n' +
                "}";
        } else if (queryType === "frase") {
            userPrompt += "Genera un objeto JSON que use exactamente este esquema:\n" +
                "{\n" +
                '  "frase": "La frase o modismo analizado en el idioma objetivo",\n' +
                '  "significado": "Explicación semántica profunda del uso de la frase en el idioma objetivo",\n' +
                '  "ejemplo": "Un párrafo breve e inmersivo en el idioma objetivo donde se aplique la frase en un contexto de uso real",\n' +
                '  "traduccion": "Traducción natural y equivalente semántico directo en el idioma de partida"\n' +
                "}";
        } else if (queryType === "texto") {
            userPrompt += "Genera una lectura guiada y devuelve un objeto JSON que use exactamente este esquema:\n" +
                "{\n" +
                '  "tema": "El tema central asignado o solicitado redactado en el idioma objetivo",\n' +
                '  "nivel": "Nivel de dificultad asignado según el marco del MCER (A1, A2, B1, B2, C1, C2)",\n' +
                '  "idea_principal": "Una oración concisa en el idioma objetivo que resuma la idea del texto",\n' +
                '  "texto": "Una lectura fluida y gramaticalmente enriquecida de máximo dos párrafos en el idioma objetivo",\n' +
                '  "traduccion": "La traducción completa de la lectura generada al idioma de partida"\n' +
                "}";
        } else if (queryType === "revision") {
            userPrompt += "Evalúa detalladamente la redacción y genera un objeto JSON que use exactamente este esquema:\n" +
                "{\n" +
                '  "evaluacion_holistica": "Una nota numérica o puntuación entera estricta sobre una escala base de 20",\n' +
                '  "areas_evaluadas": {\n' +
                '    "coherencia_cohesion": "Reseña crítica escrita en el idioma objetivo sobre el orden, conectores y fluidez",\n' +
                '    "alcance_lexico": "Reseña crítica escrita en el idioma objetivo analizando la riqueza y precisión del vocabulario usado",\n' +
                '    "control_gramatical": "Reseña crítica escrita en el idioma objetivo sobre la sintaxis, conjugación y ortografía"\n' +
                '  },\n' +
                '  "evaluacion_analitica": "Explicación global y pedagógica en el idioma de partida que justifique las ponderaciones obtenidas",\n' +
                '  "correcciones_detalladas": [\n' +
                '    { "error": "Frase u oración exacta donde se cometió el fallo", "correccion": "Frase completamente corregida y natural", "explicacion": "Explicación gramatical u ortográfica clara en el idioma de partida de por qué era un error" }\n' +
                '  ],\n' +
                '  "sugerencias": "Recomendaciones estratégicas y ejercicios específicos recomendados en el idioma de partida para prevenir estos errores"\n' +
                "}";
        }

        const apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=" + apiKey;

        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: systemPrompt + "\n\n" + userPrompt }] }],
                generationConfig: {
                    response_mime_type: "application/json"
                }
            })
        });

        if (!response.ok) {
            const errorBody = await response.text();
            return {
                statusCode: response.status,
                body: JSON.stringify({ error: "Fallo en la comunicación con la API de Google AI", details: errorBody })
            };
        }

        const responseData = await response.json();
        const modelOutput = responseData.candidates[0].content.parts[0].text;

        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            body: modelOutput
        };
    } catch (err) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: "Error interno crítico en la ejecución de la función", details: err.message })
        };
    }
};