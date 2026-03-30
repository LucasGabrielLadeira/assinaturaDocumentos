'use client'

import { createContext, useContext, useState } from 'react'

type TitleContextType = {
    title: string
    setTitle: (title: string) => void
}

const TitleContext = createContext<TitleContextType | null>(null)

export function TitleProvider({ children }: { children: React.ReactNode }) {
    const [title, setTitle] = useState('Assinaturas')

    return (
        <TitleContext.Provider value={{ title, setTitle }}>
            {children}
        </TitleContext.Provider>
    )
}

export function useTitle() {
    const context = useContext(TitleContext)
    if (!context) {
        throw new Error('useTitle must be used inside TitleProvider')
    }
    return context
}
