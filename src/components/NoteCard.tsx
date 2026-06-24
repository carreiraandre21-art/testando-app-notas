import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Props (Propriedades) que o componente recebe
interface NoteCardProps {
  title: string;
  content: string;
  onDelete: () => void;
}

/**
 * NoteCard é um COMPONENTE FUNCIONAL
 * Componentes são funções que retornam JSX (código que parece HTML)
 * 
 * JSX permite escrever código que parece HTML mas é JavaScript
 */
export function NoteCard({ title, content, onDelete }: NoteCardProps) {
  return (
    <View style={styles.card}>
      {/* Título da nota */}
      <Text style={styles.title}>{title}</Text>
      
      {/* Conteúdo da nota - truncado em 3 linhas */}
      <Text style={styles.content} numberOfLines={3}>
        {content}
      </Text>
      
      {/* Botão para deletar */}
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={onDelete}
      >
        <Text style={styles.deleteText}>Deletar</Text>
      </TouchableOpacity>
    </View>
  );
}

/**
 * StyleSheet é a forma React Native de escrever CSS
 * Similar a CSS, mas com algumas diferenças:
 * - Sem herança de estilos
 * - Propriedades em camelCase (backgroundColor, não background-color)
 * - Valores numéricos são em pontos (pt), não pixels
 */
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    marginVertical: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5a5a',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    lineHeight: 20,
  },
  deleteButton: {
    backgroundColor: '#d9534f',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
});
