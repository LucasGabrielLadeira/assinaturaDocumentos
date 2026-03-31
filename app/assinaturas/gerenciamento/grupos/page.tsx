import { fetchGrupos } from '@/services/grupos'
import HomeClient from './HomeClient'

export default async function Home() {
  const grupos = await fetchGrupos()
    
  return <HomeClient grupos={grupos} />
}