import type { Variable, RenderResult } from '@/types';

const VARIABLE_PATTERN = /\{\{\s*([^\s{}][^{}]*?)\s*\}\}/g;
const VARIABLE_NAME_PATTERN = /^[^\s{}][^{}]*$/;

export function isValidVariableName(name: string): boolean {
  return VARIABLE_NAME_PATTERN.test(name) && name.length > 0;
}

export function extractVariables(content: string): string[] {
  const matches = content.match(VARIABLE_PATTERN);
  if (!matches) return [];

  const names = new Set<string>();
  matches.forEach((match) => {
    const inner = match.slice(2, -2).trim();
    if (inner && !inner.includes('{') && !inner.includes('}')) {
      names.add(inner);
    }
  });

  return Array.from(names);
}

export function syncVariablesWithContent(
  content: string,
  existingVariables: Variable[]
): Variable[] {
  const extractedNames = extractVariables(content);
  const existingMap = new Map(existingVariables.map((v) => [v.name, v]));
  
  return extractedNames.map((name) => {
    if (existingMap.has(name)) {
      return existingMap.get(name)!;
    }
    return {
      name,
      defaultValue: '',
      description: '',
    };
  });
}

export function renderTemplate(
  content: string,
  variables: Variable[],
  values: Record<string, string>
): RenderResult {
  const missingVariables: string[] = [];
  const variableMap = new Map(variables.map((v) => [v.name, v]));
  
  const text = content.replace(VARIABLE_PATTERN, (_, varName) => {
    const name = varName.trim();
    const value = values[name];
    
    if (value === undefined || value === '') {
      const variable = variableMap.get(name);
      if (variable?.defaultValue && variable.defaultValue !== '') {
        return variable.defaultValue;
      }
      missingVariables.push(name);
      return `{{${name}}}`;
    }
    
    return value;
  });
  
  return {
    text,
    missingVariables: Array.from(new Set(missingVariables)),
  };
}

export function generateId(): string {
  return `tpl_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function formatDate(dateString: string | null): string {
  if (!dateString) return '从未使用';
  
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes} 分钟前`;
  if (hours < 24) return `${hours} 小时前`;
  if (days < 7) return `${days} 天前`;
  
  return date.toLocaleDateString('zh-CN');
}
