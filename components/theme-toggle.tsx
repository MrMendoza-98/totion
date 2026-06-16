"use client"

import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
export const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        setIsDark(document.documentElement.classList.contains("dark"))
    }, [])

    function toogle() {
        const next = !isDark
        setIsDark(next)
        document.documentElement.classList.toggle("dark", next)
        document.documentElement.classList.toggle("light", !next)
        try {
            localStorage.setItem("theme", next ? "dark" : "light")
        } catch (error) {
            // do nothing
        }
    }

    return (
        <Button 
        variant="outline" 
        size="icon" 
        onClick={toogle} 
        aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
        className="rounded-full">
            {mounted && isDark ? (
                <Moon className="size-5" aria-hidden="true" />
            ) : (
                <Sun className="size-5" aria-hidden="true" />
            )}
        </Button>
    )
}