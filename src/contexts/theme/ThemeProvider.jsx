import ThemeContext from './ThemeContext'

import React, { useEffect, useState } from 'react';

export default function ThemeProvider({children}) {
    const [theme ,setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme')
        return savedTheme ? savedTheme : 'light'
    })

    const toggleTheme = () =>{
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'))

    }
    useEffect(() => {
            
        localStorage.setItem('theme', JSON.stringify(theme))
    
    }, [theme])


    return (
        <ThemeContext.Provider value={{theme ,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}

