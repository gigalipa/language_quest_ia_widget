/**

Envía la consulta de idiomas a la función serverless de Netlify.

@param {Object} data - Datos del formulario.

@param {string} data.sourceLang - Idioma de partida.

@param {string} data.targetLang - Idioma objetivo.

@param {string} data.queryType - Tipo de consulta (vocabulario, frase, texto, revision).

@param {string} data.text - El texto o palabra ingresado por el usuario.

@returns {Promise} Respuesta estructurada del LLM en formato JSON.
*/
import { getString } from './i18n.js';
export async function sendQuestQuery(data) {
    const endpoint = getString('api_endpoint') || '/api/ask-gemma';

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        // Si el servidor responde con un estado de error (400, 500, etc.)
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || getString('api_unknown_server_error') || 'Unknown server error.');
        }

        // El backend ya nos devuelve directamente el JSON del LLM
        return await response.json();
    } catch (error) {
        console.error(getString('api_log_request_error') || 'API request error:', error);
        throw error;
    }
}