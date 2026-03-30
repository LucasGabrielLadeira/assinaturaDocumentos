"use server";
import { cookies } from "next/headers";

async function fetchDocumentos() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar documentos");
  }

  return response.json();
}

async function createDocumento(documento: any) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: documento,
      method: "POST",
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchDocumento(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchAssinaturas(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/assinaturas`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchFuncionariosVinculados(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/usuarios`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchFuncionariosDisponiveis(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/usuarios-disponiveis`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function atribuirUsuarios(id: any, matriculas: any) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/usuarios`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: matriculas,
      method: "POST",
      cache: "no-store",
    }
  );

  return response.json();
}
async function desatribuirUsuarios(id: any, matriculas: any) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/usuarios`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: matriculas,
      method: "DELETE",
      cache: "no-store",
    }
  );

  return response.json();
}

export {
  createDocumento,
  fetchDocumentos,
  fetchDocumento,
  fetchAssinaturas,
  fetchFuncionariosVinculados,
  fetchFuncionariosDisponiveis,
  atribuirUsuarios,
  desatribuirUsuarios
};
