export interface Variable {
  name: string;
  defaultValue: string;
  description: string;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  content: string;
  variables: Variable[];
  createdAt: string;
  updatedAt: string;
  lastUsedAt: string | null;
}

export interface RenderResult {
  text: string;
  missingVariables: string[];
}

export type ModalType = 'editor' | 'renderer' | null;
