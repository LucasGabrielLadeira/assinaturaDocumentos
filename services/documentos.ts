"use server";
import { cookies } from "next/headers";
import { json } from "stream/consumers";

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

async function deleteDocumento(id: number) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      method: "DELETE",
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

async function fetchDocumentosPendentes() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/me/documentos/pendentes`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  return response.json();
}

async function fetchDocumentosAssinados() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/me/documentos/assinados`,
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

async function atribuirUsuarios(id: any, matriculas: any[]) {
  if (!matriculas || matriculas.length === 0) {
    return; // 🔥 não faz nada
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/usuarios`,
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
async function assinarDocumento(documentoId: string, base64Image: string) {
  const response = await fetch(base64Image);
  const blob = await response.blob();

  // 🔥 criar arquivo
  const file = new File([blob], "assinatura.png", {
    type: "image/png",
  });

  const cookieStore = await cookies();
  // 🔥 montar formData
  const formData = new FormData();
  formData.append("imagem_assinatura", file);

  const token = cookieStore.get("token")?.value;
  console.log(formData);
  // 🔥 enviar
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${documentoId}/assinaturas`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  if (!res.ok) {
    const errorText = await res.text();
    console.error(errorText);
    throw new Error("Erro ao enviar assinatura");
  }

  return res.json();
}

async function desatribuirUsuarios(id: any, matriculas: any) {
  if (!matriculas || matriculas.length === 0) {
    return; // 🔥 não faz nada
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/assinatura-documentos/documentos/${id}/usuarios`,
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
  createDocumento,
  fetchDocumentos,
  fetchDocumento,
  fetchAssinaturas,
  fetchFuncionariosVinculados,
  fetchFuncionariosDisponiveis,
  atribuirUsuarios,
  desatribuirUsuarios,
  fetchDocumentosPendentes,
  fetchDocumentosAssinados,
  assinarDocumento,
  deleteDocumento,
};
