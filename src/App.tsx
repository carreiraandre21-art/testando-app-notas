import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { NoteList } from './components/NoteList';

/**
 * APRENDIZADO: Estado (State) em React
 * 
 * useState é um Hook que permite adicionar estado a componentes funcionais
 * Sintaxe: const [variável, setVariável] = useState(valorInicial)
 * 
 * Quando setVariável é chamado, o componente é re-renderizado com o novo valor
 */

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
}

export default function App() {
  // Estado para armazenar todas as notas
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      title: 'Bem-vindo!',
      content: 'Essa é sua primeira nota. Clique em "Deletar" para remover. Crie novas notas usando o formulário acima.',
      createdAt: new Date(),
    },
  ]);

  // Estado para o título da nova nota
  const [newTitle, setNewTitle] = useState('');

  // Estado para o conteúdo da nova nota
  const [newContent, setNewContent] = useState('');

  /**
   * Função para adicionar uma nova nota
   * 
   * Explicação:
   * 1. Cria um objeto Note com dados do formulário
   * 2. Adiciona à lista atual usando spread operator ([...notes, newNote])
   * 3. Limpa os campos do formulário
   */
  const addNote = () => {
    if (!newTitle.trim() || !newContent.trim()) {
      alert('Preencha título e conteúdo!');
      return;
    }

    const newNote: Note = {
      id: Date.now().toString(), // ID simples usando timestamp
      title: newTitle,
      content: newContent,
      createdAt: new Date(),
    };

    // Spread operator: cria novo array com nota anterior + nova nota
    setNotes([...notes, newNote]);

    // Limpa os campos
    setNewTitle('');
    setNewContent('');
  };

  /**
   * Função para deletar uma nota por ID
   * 
   * Filter cria um novo array apenas com notas que têm ID diferente
   */
  const deleteNote = (id: string) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📝 CADERNO DE ANOTAÇÕES</Text>
        <Text style={styles.headerSubtitle}>Seu app de notas</Text>
      </View>

      {/* Formulário para criar nota */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Título da nota"
          value={newTitle}
          onChangeText={setNewTitle}
          placeholderTextColor="#999"
        />

        <TextInput
          style={[styles.input, styles.inputContent]}
          placeholder="Conteúdo..."
          value={newContent}
          onChangeText={setNewContent}
          multiline
          numberOfLines={3}
          placeholderTextColor="#999"
        />

        <TouchableOpacity style={styles.addButton} onPress={addNote}>
          <Text style={styles.addButtonText}>+ Adicionar Nota</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de notas */}
      <NoteList notes={notes} onDeleteNote={deleteNote} />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#8b5a5a',
    paddingVertical: 20,
    paddingHorizontal: 15,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#e0cbc8',
    marginTop: 4,
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  inputContent: {
    marginBottom: 10,
    paddingVertical: 10,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#8b5a5a',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
