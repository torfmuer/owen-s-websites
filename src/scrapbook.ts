const rawBase = import.meta.env.PUBLIC_SCRAPBOOK_API_BASE?.trim();

function getBaseUrl(): string {
  if (!rawBase) {
    throw new Error(
      "Missing PUBLIC_SCRAPBOOK_API_BASE. Set it in .env, e.g. http://localhost:3000",
    );
  }

  return rawBase.endsWith("/") ? rawBase.slice(0, -1) : rawBase;
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${getBaseUrl()}${path}`);

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(`Scrapbook API ${res.status}: ${msg}`);
  }

  return res.json() as Promise<T>;
}

export async function getForm(formId: string) {
  return getJson<{ form: { id: string; name: string; data: Record<string, string> } }>(
    `/api/public/forms/${formId}`,
  );
}

export async function getTemplateEntry(templateId: string, entryId: string) {
  return getJson<{
    template: { id: string; name: string; description: string };
    entry: { id: string; name: string; data: Record<string, string> };
  }>(`/api/public/templates/${templateId}/entries/${entryId}`);
}
