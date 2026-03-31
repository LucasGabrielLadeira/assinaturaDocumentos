"use server";
import { cookies } from "next/headers";

async function fetchGrupos() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Erro ao buscar grupos");
  }

  return response.json();
}

async function createGrupo(grupo: any) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: grupo,
      method: "POST",
      cache: "no-store",
    }
  );

  return response.json();
}

async function deleteGrupo(id: number) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchGrupo(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchMeGrupos() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/me/grupos/`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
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
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos/${id}/usuarios`,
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
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos/${id}/usuarios-disponiveis`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function atribuirUsuarios(id: any, matriculas: any[]) {
  if (!matriculas || matriculas.length === 0) {
    return; // 🔥 não faz nada
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos/${id}/usuarios`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ matriculas }),
      cache: "no-store",
    }
  );

  return response.json();
}

async function desatribuirUsuarios(id: any, matriculas: any) {
  if (!matriculas || matriculas.length === 0) {
    return; // 🔥 não faz nada
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/grupos/${id}/usuarios`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        matriculas: matriculas,
      }),
      method: "DELETE",
      cache: "no-store",
    }
  );

  return response.json();
}

export {
  fetchGrupos,
  fetchGrupo,
  atribuirUsuarios,
  desatribuirUsuarios,
  fetchFuncionariosVinculados,
  fetchFuncionariosDisponiveis,
  createGrupo,
  fetchMeGrupos,
  deleteGrupo
};
