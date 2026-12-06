import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TextInput } from "react-native-paper";
import {useState} from "react";
import FocusTime from "./components/focusTime";

export default function App() {
    const [tasks,setTasks]=useState([]);
    const [task,setTask]=useState("");
    const [switchScreen,setSwitchScreen]=useState(false);
    const [selectedTask,setSelectedTask]=useState("")
    
    const changeScreen =()=>{
      setSwitchScreen(!switchScreen);

    };
    

    if(switchScreen){
      return <FocusTime focusTask={selectedTask} onBack={changeScreen} />;
    }

  

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.viewFlex}>
        <TextInput
          placeholder="Enter task ..."
          mode="outlined"
          label="Task"
          style={styles.input}
          value={task}
          onChangeText={handleTextChange}
        />
        <TouchableOpacity style={styles.fabutton}>
          <Text style={styles.fabtext}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.taskView}>
        <Text style={styles.taskTitle}>Things we done ☑️ :</Text>

        <View>
          <Text style={styles.tasklist}>1. Buy groceries</Text>
          <Text style={styles.tasklist}>2. Clean the house</Text>
          <Text style={styles.tasklist}>3. Walk the dog</Text>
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
    flex: 1,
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
  tasklist: {
    marginLeft: 20,
    fontSize: 18,
    color: "#fff",
    fontWeight: "semi-bold",
  },
});
