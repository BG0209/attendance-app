import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { apiCall } from '../services/api';

export default function AttendanceScreen() {
  const { id, name } = useLocalSearchParams();
  const router = useRouter();

  const today = new Date().toDateString();

  const formatTime = (timestamp: any) => {
    if (!timestamp) return "--";

    const d = new Date(Number(timestamp));
    if (isNaN(d.getTime())) return "--";

    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleAction = async (action: string) => {
    const res = await apiCall(action, {
      employeeId: id,
      name: name,
    });

    console.log("API RESPONSE:", res);

    if (res.success) {
      let message = "";

      if (action === "clockIn") {
        message = `Clocked in at ${formatTime(res.time)}`;
      }

      if (action === "clockOut") {
        message =
          `Clocked out at ${formatTime(res.time)}\n` +
          `Worked: ${res.hours}h ${res.minutes}m`;
      }

      Alert.alert("Success", message);
      router.replace('/');
    } else {
      Alert.alert("Error", res.error || "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.date}>{today}</Text>

      <Text style={styles.title}>Welcome {name}</Text>

      <TouchableOpacity
        style={[styles.button, styles.green]}
        onPress={() => handleAction("clockIn")}
      >
        <Text style={styles.text}>Clock In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.red]}
        onPress={() => handleAction("clockOut")}
      >
        <Text style={styles.text}>Clock Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    padding: 20,
  },
  date: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    padding: 20,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  green: {
    backgroundColor: 'green',
  },
  red: {
    backgroundColor: 'red',
  },
  text: {
    color: 'white',
    fontSize: 20,
  },
});