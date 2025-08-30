import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { Filter } from '../types';

type Props = {
  current: Filter;
  setFilter: (filter: Filter) => void;
};

export default function TodoFilter({ current, setFilter }: Props) {
  const filters: Filter[] = ['All', 'Active', 'Completed'];

  return (
    <View style={styles.container}>
      {filters.map(f => (
        <Pressable key={f} onPress={() => setFilter(f)}>
          <Text style={[styles.text, current === f && styles.selected]}>{f}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 10 },
  text: { fontSize: 16, color: '#555' },
  selected: { fontWeight: 'bold', color: '#000' },
});
