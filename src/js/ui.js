import { getString } from './i18n.js';

// Función para actualizar el campo de texto dinámicamente
export function updateInputHints(queryType) {
    const labelEl = document.getElementById("input-label");
    const textareaEl = document.getElementById("user-text");

    if (!labelEl || !textareaEl) return;

    const label = getString(`hint_${queryType}_label`);
    const placeholder = getString(`hint_${queryType}_placeholder`);

    if (label) labelEl.textContent = label;
    if (placeholder) textareaEl.placeholder = placeholder;
}

// Funciones de control de estado para la pantalla de carga
export function toggleLoading(show) {
    const loadingScreen = document.getElementById("loading-screen");
    const submitBtn = document.getElementById("submit-btn");

    if (show) {
        loadingScreen.classList.remove("hidden");
        submitBtn.disabled = true;
    } else {
        loadingScreen.classList.add("hidden");
        submitBtn.disabled = false;
    }
}