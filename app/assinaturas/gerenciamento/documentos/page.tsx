import { fetchDocumentos } from '@/services/documentos'
import HomeClient from './HomeClient'

export default async function Home() {
  const documentos = await fetchDocumentos()
    
  return <HomeClient documentos={documentos} />
}