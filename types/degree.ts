export type LangCode = 'tj' | 'ru' | 'en' | 'uz' | 'kg' | 'kz';

export interface DegreeTranslation {
  lang_code: LangCode | string;
  name: string;
  description: string;
  status: string;
}

export interface DegreeItem {
  id: number;
  translations: DegreeTranslation[];
  created_at: string;
  updated_at: string;
}

export interface DegreeTranslationsResponse {
  data: DegreeItem[];
  page: number;
  limit: number;
  total_count: number;
}

export interface DegreeCreateRequest {
  translations: DegreeTranslation[];
}
