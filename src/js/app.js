import { updateInputHints, toggleLoading } from './ui.js';
import { sendQuestQuery } from './api.js';
import { renderResult } from './templates.js';
import { initLocalization, changeLocale, getString } from './i18n.js';

document.addEventListener("DOMContentLoaded", async () => {
    await initLocalization();

    const queryTypeSelect = document.getElementById("query-type");
    const localeSelect = document.getElementById("locale-select");
    const questForm = document.getElementById("quest-form");
    const responseContainer = document.getElementById("response-container");
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = themeToggleBtn?.querySelector('.mode-icon');
    const themeStorageKey = 'preferredTheme';

    function getPreferredTheme() {
        const savedTheme = localStorage.getItem(themeStorageKey);
        if (savedTheme === 'light' || savedTheme === 'dark') {
            return savedTheme;
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme, save = true) {
        const body = document.body;
        body.classList.remove('dark-theme', 'light-theme');
        if (theme === 'light') {
            body.classList.add('light-theme');
            if (themeIcon) themeIcon.textContent = getString('icon_light_mode') || '🌙';
        } else {
            body.classList.add('dark-theme');
            if (themeIcon) themeIcon.textContent = getString('icon_dark_mode') || '☀️';
        }
        if (save) {
            localStorage.setItem(themeStorageKey, theme);
        }
    }

    applyTheme(getPreferredTheme(), false);

    // 1. Inicialización de pistas dinámicas según el selector
    if (queryTypeSelect) {
        updateInputHints(queryTypeSelect.value);
        queryTypeSelect.addEventListener("change", (e) => {
            updateInputHints(e.target.value);
        });
    }

    if (localeSelect) {
        localeSelect.addEventListener('change', async (event) => {
            const selectedLocale = event.target.value;
            await changeLocale(selectedLocale);
            if (queryTypeSelect) {
                updateInputHints(queryTypeSelect.value);
            }
        });
    }

    // 2. Gestión del envío del formulario (Conjuración)
    if (questForm) {
        questForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Captura de datos de los campos de entrada
            const sourceLang = document.getElementById("source-lang").value.trim();
            const targetLang = document.getElementById("target-lang").value.trim();
            const queryType = queryTypeSelect.value;
            const text = document.getElementById("user-text").value.trim();

            // Preparación de la interfaz para la espera
            toggleLoading(true);
            responseContainer.classList.add("hidden");
            responseContainer.innerHTML = "";

            try {
                // Petición a la función serverless de Netlify
                const dataResult = await sendQuestQuery({
                    sourceLang,
                    targetLang,
                    queryType,
                    text
                });

                // Construcción e inyección del HTML del resultado obtenido
                const htmlContent = renderResult(queryType, dataResult);
                responseContainer.innerHTML = htmlContent;
                responseContainer.classList.remove("hidden");

            } catch (error) {
                // Manejo visual de fallos en la consulta
                const errorTitle = getString('app_error_title') || '⚠️ SPELL FAILED';
                const errorSubtext = getString('app_error_subtext') || 'Verify the connection or key configuration.';
                responseContainer.innerHTML = "" +
                    "<div class='pixel-card error-card'>" +
                    "    <h3 class='error-title'>" + errorTitle + "</h3>" +
                    "    <p class='error-text'>" + error.message + "</p>" +
                    "    <p class='error-subtext'>" + errorSubtext + "</p>" +
                    "</div>";
                responseContainer.classList.remove("hidden");
            } finally {
                // Liberación de la pantalla de carga
                toggleLoading(false);
            }
        });
    }

    // 3. Sistema de conmutación de tema (Claro / Oscuro)
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const currentTheme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
            const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
            applyTheme(nextTheme);
        });
    }
});