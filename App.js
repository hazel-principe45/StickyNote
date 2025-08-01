import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setTask('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.bigText}>Pahirap sa buhay</Text>

      <TextInput
        style={styles.input}
        placeholder="Type something..."
        value={task}
        onChangeText={(text) => setTask(text)}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddTask}>
        <Text style={styles.buttonText}>Add Note</Text>
      </TouchableOpacity>

      <ScrollView style={styles.textList}>
        {tasks.map((item, index) => (
          <View key={index} style={styles.taskItem}>
            <Text style={styles.taskText}>{item}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: 100,
  },
  bigText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    marginTop: 40,
    width: '80%',
    fontSize: 24,
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    borderRadius: 8,
    color: '#000',
  },
  button: {
    marginTop: 30,
    backgroundColor: 'blue',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  textList: {
    marginTop: 30,
    width: '80%',
    maxHeight: 300,
  },
  taskItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  taskText: {
    fontSize: 18,
  },
});