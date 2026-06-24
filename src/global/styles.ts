/**
 * ESTILOS GLOBAIS
 * 
 * Centralize cores e tamanhos que usará em todo o app
 * Isso torna fácil fazer temas (light/dark mode) depois
 */

export const colors = {
  primary: '#8b5a5a',      // Marrom principal
  secondary: '#d9534f',    // Vermelho para ações
  background: '#f9f9f9',   // Fundo claro
  text: '#333',            // Texto escuro
  textLight: '#666',       // Texto cinza
  border: '#ddd',          // Bordas
  error: '#dc3545',        // Erro
  success: '#28a745',      // Sucesso
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
  },
};
