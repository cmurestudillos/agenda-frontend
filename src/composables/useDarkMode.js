import { ref } from 'vue';

const STORAGE_KEY = 'agenda-theme';

const isDark = ref(false);

const applyDarkMode = value => {
  document.documentElement.classList.toggle('dark-mode', value);
};

const initDarkMode = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  isDark.value = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyDarkMode(isDark.value);
};

const toggleDarkMode = () => {
  isDark.value = !isDark.value;
  localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light');
  applyDarkMode(isDark.value);
};

/**
 *
 */
export function useDarkMode() {
  return { isDark, initDarkMode, toggleDarkMode };
}
