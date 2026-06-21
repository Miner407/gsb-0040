export interface Variable {
  name: string;
  defaultValue: string;
  description: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  tags: string[];
  description: string;
  content: string;
  variables: Variable[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  lastUsedAt: string | null;
}

export interface RenderResult {
  text: string;
  missingVariables: string[];
}

export type ViewMode = 'all' | 'favorites' | 'recent';

export type ModalType = 'editor' | 'renderer' | 'import' | 'export' | null;

export interface ImportPreviewResult {
  validTemplates: Template[];
  duplicateNames: string[];
  totalCount: number;
}

export type ExportScope = 'all' | 'filtered' | 'favorites';
