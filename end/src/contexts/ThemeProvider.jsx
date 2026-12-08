
import { useState } from "react"
import { themeContext } from "./initialContext"

// real context with provider wrapper
export default function ThemeProvider({ children }) {
    const [currentTheme, setCurrentTheme] = useState("dark")

    return (
        <>
            <themeContext.Provider value={
                {
                    currentTheme,
                    setCurrentTheme,
                    theme: {
                        light: {
                            bgColor: "p-5 bg-white"
                        },
                        dark: {
                            bgColor: "p-5 bg-gray-700"
                        }
                    }
                }
            }>
                {children}
            </themeContext.Provider>
        </>
    )
}
