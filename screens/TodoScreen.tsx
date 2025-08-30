import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet, Alert, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Todo, Filter } from '../types';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';
import TodoFilter from '../components/TodoFilter';
import { loadTodos, saveTodos } from '../services/storage';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function TodoScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('All');

  useEffect(() => {
    (async () => setTodos(await loadTodos()))();
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now().toString(), text, completed: false };
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    Alert.alert('Eliminar tarea', '¿Seguro que quieres eliminarla?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setTodos(todos.filter(t => t.id !== id));
      }},
    ]);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-Do App</Text>
      <TodoInput onAdd={addTodo} />
      <TodoFilter current={filter} setFilter={setFilter} />
      <Text style={styles.counter}>
        Total: {todos.length} | Completadas: {todos.filter(t => t.completed).length}
      </Text>
      <FlatList
        data={filteredTodos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#f0f0f0' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  counter: { textAlign: 'center', marginBottom: 10 },
});
