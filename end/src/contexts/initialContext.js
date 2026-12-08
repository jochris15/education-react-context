import { createContext } from 'react';

// initial skeleton, used for destructuring
export const themeContext = createContext({
    currentTheme: "",
    setCurrentTheme: () => { },
    theme: {
        light: {
            bgColor: ""
        },
        dark: {
            bgColor: ""
        }
    }
});

