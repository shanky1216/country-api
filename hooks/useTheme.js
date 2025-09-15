import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const useTheme = () => {
    const {dark, handleDarkMode} = useContext(ThemeContext);

    return {
        dark,
        handleDarkMode
    }
}

export default useTheme