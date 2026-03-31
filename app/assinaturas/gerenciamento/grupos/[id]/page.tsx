import { fetchGrupo } from "@/services/grupos";
import PageClient from "./pageClient";

export default async function Page({ params }: { params: { id: string } }) {
    const { id } = await params;

    const grupo = await fetchGrupo(id);

    return (
        <PageClient
            id={id}
            grupo={grupo}
        />
    );
}