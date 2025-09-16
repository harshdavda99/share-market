import { createSlice } from '@reduxjs/toolkit';

const initialMode = localStorage.theme === 'dark' ? 'dark' : 'light';
document.documentElement.classList.toggle('dark', initialMode === 'dark');

// ✅ Apply class to <html> immediately
const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: initialMode },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', state.mode === 'dark');
      localStorage.theme = state.mode;
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;