import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
// Placeholder for project/task data
const projects = [
  { id: '1', name: 'Project Alpha' },
  { id: '2', name: 'Project Beta' }
];
export default function ProjectBoard({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Projects</Text>
      <FlatList
        data={projects}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Button title={item.name} onPress={() => navigation.navigate('TaskDetails', { projectId: item.id })} />
        )}
      />
    </View>
  );
}
