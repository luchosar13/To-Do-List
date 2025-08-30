import React from 'react';
import { Pressable, Text, StyleSheet, LayoutAnimation, Platform, UIManager, View } from 'react-native';
import { Todo } from '../types';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  const handleToggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggle(todo.id);
  };

  const handleDelete = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onDelete(todo.id);
  };

  return (
    <Pressable
      onLongPress={handleDelete}
      style={[styles.item, todo.completed && styles.completed]}
    >
      <Pressable style={styles.textContainer} onPress={handleToggle}>
        <Text style={[styles.text, todo.completed && styles.completedText]}>
          {todo.text}
        </Text>
      </Pressable>
      <Pressable style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>🗑</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 10,
  },
  completed: { backgroundColor: '#d1ffd6' },
  textContainer: { flex: 1 },
  text: { fontSize: 18 },
  completedText: { textDecorationLine: 'line-through', color: '#888' },
  deleteButton: { marginLeft: 15, padding: 5 },
  deleteText: { fontSize: 18, color: 'red' },
});
