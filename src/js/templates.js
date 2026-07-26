/**
 * Orquesta la renderización del resultado según el módulo activo.
 * 
 * @param {string} queryType - El tipo de consulta efectuada.
 * @param {Object} data - Objeto JSON con los datos del LLM.
 * @returns {string} Cadena de texto con la estructura HTML lista.
 */
import { getString } from './i18n.js';
const T = (key, fallback) => getString(key) || fallback;
export function renderResult(queryType, data) {
    switch (queryType) {
        case "vocabulario":
            return renderVocabulario(data);
        case "frase":
            return renderFrase(data);
        case "texto":
            return renderTexto(data);
        case "revision":
            return renderRevision(data);
        default:
            return T('unknown_module_error', 'Data module not recognized.');
    }
}

function renderVocabulario(data) {
    return "" +
        "<div class='pixel-card vocab-card'>" +
        "    <h3 class='loot-title'>" + T('template_vocab_title', '⚔️ New Term Acquired') + "</h3>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_vocab_label_palabra', 'Word:') + "</span> <span class='field-value highlight'>" + data.palabra + "</span></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_vocab_label_categoria', 'Category:') + "</span> <span class='field-value'>" + data.categoria + "</span></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_vocab_label_pronunciacion', 'Pronunciation:') + "</span> <span class='field-value phonetic'>[" + data.pronunciacion + "]</span></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_vocab_label_significado', 'Meaning:') + "</span> <p class='field-text'>" + data.significado + "</p></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_vocab_label_traduccion', 'Translation:') + "</span> <p class='field-text italic'>" + data.traduccion + "</p></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_vocab_label_ejemplo', 'Example sentence:') + "</span> <p class='field-box'>" + data.ejemplo + "</p></div>" +
        "</div>";
}

function renderFrase(data) {
    return "" +
        "<div class='pixel-card phrase-card'>" +
        "    <h3 class='loot-title'>" + T('template_frase_title', '📜 Expression Scroll') + "</h3>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_frase_label_frase', 'Phrase:') + "</span> <span class='field-value highlight'>" + data.frase + "</span></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_frase_label_traduccion', 'Equivalent translation:') + "</span> <p class='field-text italic'>" + data.traduccion + "</p></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_frase_label_significado', 'Semantic context:') + "</span> <p class='field-text'>" + data.significado + "</p></div>" +
        "    <div class='pixel-field'><span class='field-label'>" + T('template_frase_label_ejemplo', 'Context immersion:') + "</span> <p class='field-box'>" + data.ejemplo + "</p></div>" +
        "</div>";
}

function renderTexto(data) {
    return "" +
        "<div class='pixel-card text-card'>" +
        "    <h3 class='loot-title'>" + T('template_texto_title', '🗺️ Reading Map') + "</h3>" +
        "    <div class='loot-meta'>" +
        "        <span class='pixel-field'><span class='field-label'>" + T('template_texto_label_tema', 'Topic:') + "</span> <span class='field-value'>" + data.tema + "</span></span>" +
        "        <span class='badge-level'>" + data.nivel + "</span>" +
        "    </div>" +
        "    <div class='pixel-field margin-top'><span class='field-label'>" + T('template_texto_label_idea', 'Main idea:') + "</span> <p class='field-text italic'>\"" + data.idea_principal + "\"</p></div>" +
        "    <div class='pixel-field margin-top'><span class='field-label'>" + T('template_texto_label_lectura', 'Guided reading:') + "</span> <p class='field-box text-block'>" + data.texto + "</p></div>" +
        "    <div class='pixel-field margin-top'><span class='field-label'>" + T('template_texto_label_traduccion', 'Support translation:') + "</span> <p class='field-box text-block muted'>" + data.traduccion + "</p></div>" +
        "</div>";
}

function renderRevision(data) {
    let errorCards = "";

    if (data.correcciones_detalladas && data.correcciones_detalladas.length > 0) {
        data.correcciones_detalladas.forEach(item => {
            errorCards += "" +
                "<div class='error-log-item'>" +
                "    <div class='log-line strike'>❌ " + item.error + "</div>" +
                "    <div class='log-line fix'>✅ " + item.correccion + "</div>" +
                "    <p class='log-explain'><strong>" + T('template_revision_analysis_prefix', 'Analysis:') + "</strong> " + item.explicacion + "</p>" +
                "</div>";
        });
    } else {
        errorCards = "<div class='perfect-score-msg'>" + T('template_revision_perfect_score', '✨ Flawless! No structural writing errors were identified.') + "</div>";
    }

    return "" +
        "<div class='pixel-card loot-revision'>" +
        "    <h3 class='loot-title'>" + T('template_revision_title', '📊 Evaluation Report') + "</h3>" +
        "    " +
        "    <div class='score-container'>" +
        "        <span class='score-label'>" + T('template_revision_score_label', 'SCORE ACHIEVED:') + "</span>" +
        "        <span class='score-number'>" + data.evaluacion_holistica + " / 20</span>" +
        "    </div>" +
        "    " +
        "    <h4 class='sub-pixel-title'>" + T('template_revision_stats_title', 'Attribute Statistics') + "</h4>" +
        "    <div class='stats-block'>" +
        "        <div class='stat-bar-row'><span>" + T('template_revision_stat_coherencia', 'Coherence & Cohesion:') + "</span> <p class='stat-desc'>" + data.areas_evaluadas.coherencia_cohesion + "</p></div>" +
        "        <div class='stat-bar-row'><span>" + T('template_revision_stat_lexico', 'Lexical Range:') + "</span> <p class='stat-desc'>" + data.areas_evaluadas.alcance_lexico + "</p></div>" +
        "        <div class='stat-bar-row'><span>" + T('template_revision_stat_gramatical', 'Grammar Control:') + "</span> <p class='stat-desc'>" + data.areas_evaluadas.control_gramatical + "</p></div>" +
        "    </div>" +
        "    " +
        "    <div class='pixel-field margin-top'><span class='field-label'>" + T('template_revision_juicio_label', 'Tutor Judgment:') + "</span> <p class='field-box'>" + data.evaluacion_analitica + "</p></div>" +
        "    " +
        "    <h4 class='sub-pixel-title margin-top'>" + T('template_revision_errors_title', 'Error Log') + "</h4>" +
        "    <div class='error-log-container'>" + errorCards + "</div>" +
        "    " +
        "    <div class='pixel-field margin-top'><span class='field-label'>" + T('template_revision_consejos_label', 'Improvement Tips:') + "</span> <p class='field-box advice-box'>" + (data.sugerencias || data.sugerences || "") + "</p></div>" +
        "</div>";
}