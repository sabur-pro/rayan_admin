import { API_BASE_URL, fetchWithAuth } from '@/lib/http';

export interface Chapter {
  id: number;
  material_id: number;
  lang_code: string;
  doc_path: string;
  parent_id?: number;
  anchor: string;
  name: string;
  description: string;
  position: number;
  children?: Chapter[];
}

export interface CreateChapterPayload {
  material_id: number;
  lang_code: string;
  doc_path: string;
  parent_id?: number;
  anchor?: string;
  name: string;
  description?: string;
  position?: number;
}

export interface UpdateChapterPayload {
  name?: string;
  description?: string;
  anchor?: string;
  position?: number;
  parent_id?: number;
  clear_parent?: boolean;
}

async function readError(response: Response, action: string): Promise<never> {
  const text = await response.text().catch(() => '');
  throw new Error(`${action}: ${response.status} ${text}`);
}

export async function getChapters(
  materialId: number,
  langCode: string,
  docPath: string
): Promise<Chapter[]> {
  const url =
    `${API_BASE_URL}/reader/chapters?material_id=${materialId}` +
    `&lang_code=${encodeURIComponent(langCode)}` +
    `&doc_path=${encodeURIComponent(docPath)}`;

  const response = await fetchWithAuth(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) await readError(response, 'Не удалось загрузить главы');

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

export async function createChapter(payload: CreateChapterPayload): Promise<Chapter> {
  const response = await fetchWithAuth(`${API_BASE_URL}/reader/chapter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) await readError(response, 'Не удалось создать главу');
  return response.json();
}

export async function updateChapter(
  id: number,
  payload: UpdateChapterPayload
): Promise<Chapter> {
  const response = await fetchWithAuth(`${API_BASE_URL}/reader/chapter/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) await readError(response, 'Не удалось обновить главу');
  return response.json();
}

export async function deleteChapter(id: number): Promise<void> {
  const response = await fetchWithAuth(`${API_BASE_URL}/reader/chapter/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) await readError(response, 'Не удалось удалить главу');
}

export async function reorderChapters(
  items: { id: number; parent_id?: number; position: number }[]
): Promise<void> {
  const response = await fetchWithAuth(`${API_BASE_URL}/reader/chapters/reorder`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items }),
  });
  if (!response.ok) await readError(response, 'Не удалось изменить порядок глав');
}

export async function rebindDocument(
  materialId: number,
  langCode: string,
  oldDocPath: string,
  newDocPath: string
): Promise<void> {
  const response = await fetchWithAuth(`${API_BASE_URL}/reader/document/rebind`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      material_id: materialId,
      lang_code: langCode,
      old_doc_path: oldDocPath,
      new_doc_path: newDocPath,
    }),
  });
  if (!response.ok) await readError(response, 'Не удалось перепривязать данные читалки');
}

export function flattenChapters(
  chapters: Chapter[],
  depth = 0
): { chapter: Chapter; depth: number }[] {
  return chapters.flatMap((chapter) => [
    { chapter, depth },
    ...flattenChapters(chapter.children || [], depth + 1),
  ]);
}

export function isBookDocument(path: string): boolean {
  const extension = path.split('?')[0].split('.').pop()?.toLowerCase();
  return extension === 'json' || extension === 'md';
}
