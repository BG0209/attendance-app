import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { apiCall } from '../services/api';

export default function LoginScreen() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [pin, setPin] = useState('');

  const router = useRouter();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const res = await apiCall("getEmployees");
    setEmployees(res || []);
  };

  const handleLogin = async () => {
    if (!selectedEmployee || !pin) {
      Alert.alert("Error", "Select employee and enter PIN");
      return;
    }

    const res = await apiCall("login", {
      name: selectedEmployee.name,
      pin: pin,
    });

    if (res.success) {
      setPin('');
      setSelectedEmployee(null);

      router.push({
        pathname: '/attendance',
        params: {
          id: res.id,
          name: res.name,
        },
      });
    } else {
      setPin('');
      Alert.alert("Error", "Invalid PIN");
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.date}>{new Date().toDateString()}</Text>

      <Text style={styles.title}>Select Employee</Text>

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.item,
              selectedEmployee?.id === item.id && styles.selected,
            ]}
            onPress={() => setSelectedEmployee(item)}
          >
            <Text style={styles.itemText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      <TextInput
        placeholder="Enter PIN"
        keyboardType="numeric"
        secureTextEntry
        style={styles.input}
        value={pin}
        onChangeText={setPin}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  date: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    marginBottom: 10,
  },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  selected: {
    backgroundColor: '#d0f0c0',
  },
  itemText: {
    fontSize: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    fontSize: 18,
    marginTop: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: 'green',
    padding: 15,
    marginTop: 15,
    alignItems: 'center',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
});