import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  FlatList,
} from 'react-native';
import { NoteCard } from './NoteCard';

// Interface define a forma de um objeto Note
interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

interface NoteListProps {
  notes: Note[];
  onDeleteNote: (id: string) => void;
}

/**
 * NoteList exibe uma lista de notas
 * 
 * FlatList é o componente ideal para listas em React Native
 * porque otimiza a performance (renderiza apenas items visíveis)
 */
export function NoteList({ notes, onDeleteNote }: NoteListProps) {
  // Se não há notas, mostra mensagem vazia
  if (notes.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Nenhuma nota criada ainda 📝
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={notes}
      renderItem={({ item }) => (
        <NoteCard
          title={item.title}
          content={item.content}
          onDelete={() => onDeleteNote(item.id)}
        />
      )}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      scrollEnabled={true}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 15,
    paddingBottom: 30,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
