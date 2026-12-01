
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { useFonts } from 'expo-font';


import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import { useTodos } from './hooks/useTodos';

export default function App() {
    
    const [fontsLoaded] = useFonts({
      Interceptor: require('./assets/fonts/Interceptor.otf'),
    });

    const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
    
  if (!fontsLoaded) {
    return null;
  }

  return (
     <View style={styles.container}>
            <Text style={styles.heading}>Todo List</Text>

            <TodoInput onAdd={addTodo} />

            <FlatList
                data={todos}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
container: {
        flex: 1,
        padding: 20,
        paddingTop: 60,
        backgroundColor: 'black',

    },
    heading: {
      width: '100%',
      textAlign: 'center',
      fontFamily: 'Interceptor',
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 20,
      color: 'green',

    }
});
