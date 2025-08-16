import React, { useState } from 'react';
import { View, Text, Button, TextInput } from 'react-native';
// Placeholder for Cognito integration
export default function AuthScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = () => {
    // TODO: Integrate AWS Cognito authentication
    navigation.replace('Projects');
  };
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Login to TaskOrbit</Text>
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={{ borderWidth: 1, margin: 8, width: 200 }} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth: 1, margin: 8, width: 200 }} />
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
