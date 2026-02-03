import { StatusBar } from 'expo-status-bar';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import dummyData from './data/dummyData';
import Row from './components/Row';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'TODO_ITEMS';

export default function App() {
  const [input, setInput] = useState('')
  const [todos, setTodos] = useState(dummyData)


  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) setTodos(JSON.parse(json));
      } catch (e) {

      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);


  function buttonClicked() {
    setTodos([{ id: todos.length + 1, title: input, done: false },
    ...todos
    ])
  }

  function toggleDone(id: number) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo List</Text>
      <View style={styles.row}>
        <TextInput
          onChangeText={setInput}
          value={input}
          placeholder="Add task"
          keyboardType="default" />
        <Button
          onPress={() => buttonClicked()}
          title="Save"
          color="#3a5ed6ff"
        />

      </View>
      <ScrollView>
        {
          todos.map(item => (
            <Row
              key={item.id}
              id={item.id}
              title={item.title}
              done={item.done}
              toggleDone={toggleDone}
            />
          ))
        }
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 16,
  }
});
