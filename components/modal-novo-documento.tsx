'use client';

import {
    Dialog,
    DialogContent,
    DialogOverlay,
    DialogTitle,
    DialogDescription
} from "./ui/dialog";

import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { createDocumento } from "@/services/documentos";
import { fetchMeGrupos } from "@/services/grupos";

type Grupo = {
    id: number;
    nome: string;
};

type Props = {
    open: boolean;
    onClose: (open: boolean) => void;
};

export default function ModalNovoDocumento({ open, onClose }: Props) {

    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [grupoId, setGrupoId] = useState('');
    const [arquivo, setArquivo] = useState<File | null>(null);

    const [grupos, setGrupos] = useState<Grupo[]>([]);
    const [loading, setLoading] = useState(false);
    const [loadingGrupos, setLoadingGrupos] = useState(false);

    // 🔥 carregar grupos quando abrir modal
    useEffect(() => {
        if (!open) return;

        async function loadGrupos() {
            try {
                setLoadingGrupos(true);
                const response = await fetchMeGrupos();
                setGrupos(response);
            } catch (error) {
                console.error("Erro ao carregar grupos", error);
            } finally {
                setLoadingGrupos(false);
            }
        }

        loadGrupos();
    }, [open]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!titulo || !grupoId || !arquivo) {
            alert("Preencha todos os campos obrigatórios");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append('titulo', titulo);
            formData.append('descricao', descricao);
            formData.append('grupo_id', grupoId);
            formData.append('documento', arquivo);

            const response = await createDocumento(formData);

            if (response.success) {
                // reset
                setTitulo('');
                setDescricao('');
                setGrupoId('');
                setArquivo(null);

                onClose(false);
            } else {
                console.error(response);
                alert("Erro ao criar documento");
            }

        } catch (error) {
            console.error(error);
            alert("Erro inesperado");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogOverlay className="fixed inset-0 bg-black/50" />

            <DialogContent className="max-w-lg bg-white p-6 rounded-2xl shadow-xl">
                <DialogTitle className="text-lg font-semibold mb-1">
                    Novo Documento
                </DialogTitle>

                <DialogDescription className="text-sm text-gray-500 mb-4">
                    Preencha os dados para cadastrar um novo documento.
                </DialogDescription>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {/* Título */}
                    <Input
                        placeholder="Título do documento *"
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                    />

                    {/* Descrição */}
                    <Textarea
                        placeholder="Descrição (opcional)"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />

                    {/* SELECT DE GRUPOS */}
                    <div className="flex flex-col gap-1">
                        <label className="text-sm text-gray-600">
                            Grupo *
                        </label>

                        <select
                            value={grupoId}
                            onChange={(e) => setGrupoId(e.target.value)}
                            className="border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">
                                {loadingGrupos ? 'Carregando...' : 'Selecione um grupo'}
                            </option>

                            {grupos.map((grupo) => (
                                <option key={grupo.id} value={grupo.id}>
                                    {grupo.nome}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Arquivo */}
                    <Input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setArquivo(e.target.files?.[0] || null)}
                    />

                    {/* Botões */}
                    <div className="flex justify-end gap-2 mt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onClose(false)}
                            disabled={loading}
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Salvando...' : 'Salvar'}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}