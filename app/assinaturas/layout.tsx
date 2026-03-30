import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Sidebar from '@/components/sidebar'
import { TitleProvider } from '../../context/titleContext'

export default async function RelatoriosLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const token = (await cookies()).get('token')

    if (!token) {
        redirect('/login')
    }

    return (

        <TitleProvider>

            <div className="h-screen flex bg-gray-100 overflow-hidden">
                    <Sidebar />

                    <div className="flex flex-1 flex-col overflow-hidden">
                        <Header />

                        <main className="flex-1 p-6 overflow-y-auto">
                            {children}
                        </main>
                    </div>
            </div>

        </TitleProvider>

    )
}
