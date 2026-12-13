export async function fetchCertificacoes(signal) {
  const url = import.meta.env.BASE_URL + "api/certificacoes.json";
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `Falha ao carregar certificações (HTTP ${response.status}).`,
    );
  }

  const data = await response.json();
  const valid =
    Array.isArray(data) &&
    data.every(
      (item) =>
        item &&
        ["tag", "title", "org"].every(
          (field) => typeof item[field] === "string" && item[field].trim(),
        ) &&
        ["date", "extra"].every(
          (field) => item[field] == null || typeof item[field] === "string",
        ),
    );

  if (!valid) throw new Error("Formato de certificações inválido.");
  return data;
}
