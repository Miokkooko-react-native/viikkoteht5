import { StatusBar } from 'expo-status-bar';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Row from './components/Row';
import { useState, useEffect, useReducer } from 'react';
import { RowData } from './types/RowData';
import { useTodos } from './hooks/UseTodos';



export default function App() {
  const [input, setInput] = useState('')
  const {state, buttonClicked, toggleDone, deleteTodo} = useTodos()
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
          onPress={() => buttonClicked(input)}
          title="Save"
          color="#3a5ed6ff"
        />

      </View>
      <ScrollView>
        {
          state.map(item => (
            <Row
              key={item.id}
              id={item.id}
              title={item.title}
              done={item.done}
              toggleDone={toggleDone}
              deleteTodo={deleteTodo}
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
