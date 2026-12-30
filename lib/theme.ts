export const THEME_STORAGE_KEY = "gb-theme";

/** Runs before first paint so dark is the default and a saved light choice applies at once. Plain string: safe to inline in the root layout. */
export const themeInitScript = `try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='light')document.documentElement.classList.remove('dark')}catch(e){}`;
