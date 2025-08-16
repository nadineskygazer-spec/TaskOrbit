import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
// Placeholder for tasks
const tasks = [
  { id: '101', name: 'Design UI', status: 'In Progress' },
  { id: '102', name: 'Setup Backend', status: 'Pending' }
];
export default function TaskDetails({ route }) {
  const { projectId } = route.params;
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20 }}>Tasks for Project {projectId}</Text>
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 8 }}>
            <Text>{item.name} - {item.status}</Text>
            <Button title="Update" onPress={() => {}} />
          </View>
        )}
      />
    </View>
  );
}
