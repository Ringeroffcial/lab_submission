import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Keyboard } from 'react-native';
import React, { useState } from 'react';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginMessage, setLoginMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleValidation = () => {
    Keyboard.dismiss();
    setLoginMessage('');
    
    if (!username || !password) {
      setIsLoggedIn(false);
      setLoginMessage("Please fill in both fields");
      return;
    }

    if (username.length < 4) {
      setIsLoggedIn(false);
      setLoginMessage("Username must be at least 4 characters");
      return;
    }

    if (password.length < 7) {
      setIsLoggedIn(false);
      setLoginMessage("Password must be at least 7 characters");
      return;
    }

    if (username && password) {
      setIsLoggedIn(true);
      setLoginMessage("Login successful!");
    } 
  };

  return (
    <View style={styles.container}>
      {isLoggedIn ? (
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome, {username}!</Text>
        </View>
      ) : (
        <>
          <Text style={styles.loginText}>Login</Text>
          <StatusBar style="auto" />

          <View style={styles.loginInputs}>
            <Text style={styles.label}>Username:</Text>
            <TextInput
              style={[
                styles.input,
                (loginMessage.includes("Invalid") || loginMessage.includes("Username")) && styles.errorInput
              ]}
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                setLoginMessage('');
              }}
              placeholder="Enter username (min 4 chars)"
              placeholderTextColor="#999"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password:</Text>
            <TextInput
              style={[
                styles.input,
                (loginMessage.includes("Invalid") || loginMessage.includes("Password")) && styles.errorInput
              ]}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setLoginMessage('');
              }}
              placeholder="Enter password (min 7 chars)"
              placeholderTextColor="#999"
              secureTextEntry={true}
            />

            <TouchableOpacity
              style={[
                styles.LoginBtn,
                (!username || !password) && styles.disabledBtn
              ]}
              onPress={handleValidation}
              disabled={!username || !password}
            >
              <Text style={styles.LoginBtnText}>Login</Text>
            </TouchableOpacity>

            {loginMessage ? (
              <Text style={[
                styles.messageText,
                isLoggedIn ? styles.successText : styles.errorText
              ]}>
                {loginMessage}
              </Text>
            ) : null}
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  welcomeContainer: {
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'green',
  },
  loginText: {
    marginBottom: 40,
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  loginInputs: {
    width: '100%',
    maxWidth: 400,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  errorInput: {
    borderColor: 'red',
    backgroundColor: '#fff0f0',
  },
  label: {
    marginBottom: 8,
    fontWeight: '600',
    color: '#555',
    fontSize: 16,
  },
  LoginBtn: {
    backgroundColor: '#4285F4',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  disabledBtn: {
    backgroundColor: '#cccccc',
  },
  LoginBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  messageText: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
    padding: 10,
    borderRadius: 5,
  },
  successText: {
    color: 'green',
    backgroundColor: '#e8f5e9',
  },
  errorText: {
    color: 'red',
    backgroundColor: '#ffebee',
  },
});