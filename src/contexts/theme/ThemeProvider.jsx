import ThemeContext from './ThemeContext'

import React, { useState } from 'react';

export default function ThemeProvider({children}) {
    const [theme ,setTheme] = useState('light')

    const toggleTheme = () =>{
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'))

    }
    return (
        <ThemeContext.Provider value={{theme ,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}

