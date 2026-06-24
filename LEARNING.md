# 📚 Guia de Aprendizado - Projeto Remember

## O que foi criado:

### ✅ Fase 1 - Fundamentos (ATUAL)
- **App.tsx**: Componente principal com estado (useState)
- **NoteCard**: Componente para exibir uma nota individual
- **NoteList**: Componente que renderiza lista de notas
- **styles.ts**: Estilos globais reutilizáveis

---

## 🚀 Como testar agora:

```bash
# Terminal 1 - Inicie o servidor
npm start

# Terminal 2 - Abra no navegador (ou escaneie QR code)
npm run web
```

---

## 📖 Conceitos Aprendidos Até Agora:

### 1. **Componentes Funcionais**
```tsx
// Componente é uma função que retorna JSX
export function NoteCard() {
  return <View>...</View>
}
```

### 2. **Props (Propriedades)**
```tsx
// Props são argumentos passados para componentes
interface NoteCardProps {
  title: string;
  onDelete: () => void;
}

export function NoteCard({ title, onDelete }: NoteCardProps) {
  return <Text>{title}</Text>
}
```

### 3. **Estado (useState)**
```tsx
const [notes, setNotes] = useState<Note[]>([]);

// Quando você chama setNotes(), o componente re-renderiza
setNotes([...notes, newNote]);
```

### 4. **StyleSheet (CSS em React Native)**
```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,           // Preenche todo espaço disponível
    padding: 15,       // 15 pontos de espaçamento
    backgroundColor: '#fff',
  }
});
```

### 5. **Renderização Condicional**
```tsx
if (notes.length === 0) {
  return <Text>Nenhuma nota</Text>;
}
```

---

## 🎯 Próximas Fases (Exercícios):

### Fase 2 - Edição de Notas
- [ ] Criar componente para editar nota existente
- [ ] Usar modal ou navegação para edição
- [ ] Aprender: Modais, Navegação Stack

### Fase 3 - Persistência
- [ ] Salvar notas no AsyncStorage (banco de dados local)
- [ ] Carregar notas ao iniciar app
- [ ] Aprender: Effects (useEffect), AsyncStorage

### Fase 4 - Navegação
- [ ] Criar telas separadas (Lista, Detalhes, Criar)
- [ ] Implementar React Navigation
- [ ] Aprender: Stack Navigator, Rotas

### Fase 5 - Melhorias
- [ ] Busca/Filtro de notas
- [ ] Categorias/Tags
- [ ] Tema escuro
- [ ] Compartilhamento de notas

---

## 💡 Dicas para Aprender:

1. **Altere os estilos** - Mude cores, fontes, espaçamentos
2. **Crie novos campos** - Adicione data, categoria, prioridade
3. **Teste Props** - Passe diferentes valores para componentes
4. **Verifique no DevTools** - Use React Native Debugger

---

## 📚 Recursos:

- Docs Expo: https://docs.expo.dev/
- React Native Docs: https://reactnative.dev/
- Tipos TypeScript: https://www.typescriptlang.org/

---

## ❓ Próxima Pergunta:

Qual aspecto quer explorar primeiro?
- Editar notas existentes?
- Salvar dados persistentemente?
- Criar navegação com múltiplas telas?
