import { cookies } from "next/headers";

export async function getRelatorio(params?: string) {
  const token = (await cookies()).get("token")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/grupos${
      params ? "?" + params : ""
    }`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Não autorizado");
  }

  return res.json();
}
