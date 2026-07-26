const AVAILABLE_LOCALES = ['en', 'es', 'fr', 'pt'];
const DEFAULT_LOCALE = 'en';
let localeDoc = null;
let currentLocale = DEFAULT_LOCALE;

function resolveBrowserLocale() {
    const languages = navigator.languages || [navigator.language || DEFAULT_LOCALE];

    for (const rawLang of languages) {
        if (!rawLang) continue;
        const baseLang = rawLang.toLowerCase().split(/[-_]/)[0];
        if (AVAILABLE_LOCALES.includes(baseLang)) {
            return baseLang;
        }
    }

    return DEFAULT_LOCALE;
}

async function loadLocaleFile(locale) {
    const localeFile = new URL(`../strings_${locale}.xml`, import.meta.url).href;
    const response = await fetch(localeFile);
    if (!response.ok) {
        throw new Error(`Locale file not found: ${localeFile}`);
    }

    const xmlText = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');
    const parseError = doc.querySelector('parsererror');
    if (parseError) {
        throw new Error(`Invalid XML in locale file: ${localeFile}`);
    }

    return doc;
}

async function loadLocale(locale) {
    try {
        return await loadLocaleFile(locale);
    } catch (error) {
        if (locale !== DEFAULT_LOCALE) {
            currentLocale = DEFAULT_LOCALE;
            return await loadLocale(DEFAULT_LOCALE);
        }
        throw new Error('Unable to load any locale file.');
    }
}

export function getCurrentLocale() {
    return currentLocale;
}

export function setCurrentLocale(locale) {
    if (AVAILABLE_LOCALES.includes(locale)) {
        currentLocale = locale;
    }
}

export function getString(key) {
    if (!localeDoc) return '';
    const node = localeDoc.querySelector(`string[id="${key}"]`);
    return node ? node.textContent.trim() : '';
}

function applyLocalization() {
    document.documentElement.lang = currentLocale;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        const text = getString(key);
        if (!text) return;
        if (el.tagName === 'TITLE') {
            document.title = text;
        }
        el.textContent = text;
    });

    const localeSelect = document.getElementById('locale-select');
    if (localeSelect) {
        localeSelect.value = currentLocale;
    }

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.dataset.i18nPlaceholder;
        const text = getString(key);
        if (text) el.placeholder = text;
    });

    document.querySelectorAll('[data-i18n-value]').forEach((el) => {
        const key = el.dataset.i18nValue;
        const text = getString(key);
        if (text) el.value = text;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
        const attrDefinition = el.dataset.i18nAttr;
        if (!attrDefinition) return;
        const [attr, key] = attrDefinition.split(':');
        if (!attr || !key) return;
        const text = getString(key);
        if (text) el.setAttribute(attr, text);
    });
}

export async function initLocalization() {
    const storedLocale = localStorage.getItem('preferredLocale');
    const locale = storedLocale && AVAILABLE_LOCALES.includes(storedLocale)
        ? storedLocale
        : resolveBrowserLocale();

    setCurrentLocale(locale);
    localeDoc = await loadLocale(currentLocale);
    applyLocalization();
}

export async function changeLocale(locale) {
    if (!AVAILABLE_LOCALES.includes(locale) || locale === currentLocale) {
        return;
    }

    setCurrentLocale(locale);
    localeDoc = await loadLocale(currentLocale);
    applyLocalization();
    localStorage.setItem('preferredLocale', currentLocale);
}
