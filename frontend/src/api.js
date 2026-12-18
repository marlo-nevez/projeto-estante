export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

export async function chamarApi(caminho, opcoes = {}) {
  const response = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...opcoes.headers,
    },
  });

  if (response.status === 204) return null;

  const dados = await response.json();

  if (!response.ok) {
    throw new Error(dados.erro || "Não foi possível falar com a API.");
  }

  return dados;
}
