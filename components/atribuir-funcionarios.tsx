'use client'

import { useEffect, useState } from "react";
import { atribuirUsuarios, desatribuirUsuarios, fetchFuncionariosDisponiveis, fetchFuncionariosVinculados } from "@/services/documentos";
import TransferList from "./transfer-list";
import { Loader2 } from "lucide-react"; // Opcional: ícone de carregamento

export default function AtribuirFuncionarios({ id }: any) {
    const [left, setLeft] = useState<any[]>([]);
    const [right, setRight] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [atribuidos, setAtribuidos] = useState<any[]>([]);
    const [desatribuidos, setDesatribuidos] = useState<any[]>([]);

    useEffect(() => {
        async function loadData() {
            try {
                setIsLoading(true);
                // Executa as duas chamadas em paralelo para ganhar tempo
                const [disponiveis, vinculados] = await Promise.all([
                    fetchFuncionariosDisponiveis(id),
                    fetchFuncionariosVinculados(id)
                ]);

                setLeft(
                    disponiveis.map((f: any) => ({
                        id: f.matricula,
                        label: f.nome
                    }))
                );

                setRight(
                    vinculados.map((f: any) => ({
                        // Padronizado para f.matricula para bater com o ID do left
                        id: f.matricula || f.usuario_matricula,
                        label: f.nome
                    }))
                );
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setIsLoading(false);
            }
        }

        loadData();
    }, [id]);

    // Exibição do estado de carregamento
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[300px] gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p className="text-sm font-medium">Carregando usuários...</p>
            </div>
        );
    }

    return (
        <TransferList
            initialLeft={left}
            initialRight={right}
            leftTitle="Usuários Disponíveis"
            rightTitle="Usuários Vinculados"
            onMoveToRight={(items) => {
                // Pega só as matrículas dos itens movidos
                const matriculas = items.map(item => item.id);

                // Adiciona à lista de atribuidos
                setAtribuidos([...atribuidos, ...matriculas]);

                // Remove da lista de desatribuidos
                setDesatribuidos(desatribuidos.filter(item => !matriculas.includes(item)));
            }}

            onMoveToLeft={(items) => {
                const matriculas = items.map(item => item.id);

                // Adiciona à lista de desatribuidos
                setDesatribuidos([...desatribuidos, ...matriculas]);

                // Remove da lista de atribuidos
                setAtribuidos(atribuidos.filter(item => !matriculas.includes(item)));
            }}
            onApply={(left, right) => {
                if (atribuidos.length > 0) {
                    atribuirUsuarios(id, atribuidos);
                }

                if (desatribuidos.length > 0) {
                    desatribuirUsuarios(id, desatribuidos);
                }
            }}
            onCancel={() => console.log("Cancelado")}
        />
    );
}