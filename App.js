import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput } from "react-native-paper";
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewFlex}>
        <TextInput
          placeholder="Enter task ..."
          mode="outlined"
          label="Task"
          style={styles.input}
        />
        <TouchableOpacity style={styles.fabutton}>
          <Text style={styles.fabtext}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.taskView}>
        <Text style={styles.taskTitle}>Things we done ☑️ :</Text>
       <View>
        /*pause at here 35:55*/
       </View>
      
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "hsl(259, 82%, 22%)",
  },
  input: {
    
    flex:1
  },
  viewFlex: {
    flexDirection: "row",
    padding: 20,
    
  },

  fabutton: {
    marginLeft: 10,
    height: 60,
    width: 60,
    borderWidth: 1,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
    borderColor: "#fff",
  },
  fabtext: {
    fontSize: 20,
    color: "#fff",
  },
  taskTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 22,
    marginLeft: 20,
  },
  taskView: {
    marginTop: 20,
  },
});
