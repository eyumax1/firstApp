import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";

export default function FocusTime({ focusTask, onBack }) {
  const times = [600, 900, 1200]; //10,15,20 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);

  const timeFormat = (times) => {
    const minutes = Math.floor(times / 60);
    const seconds = Math.floor(times % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""} ${seconds}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.timerText}>{timeFormat(times[0])}</Text>

      <Text style={styles.subTitle}>Focusing on:</Text>

      <Text style={styles.focusTask}>{focusTask}</Text>

      <View
        style={{
          height: 10,
          width: "100%",
          backgroundColor: "hsl(239, 33%, 51%)",
          marginTop: 30,
        }}
      />

      <View style={styles.timeOption}>
        {times.map((times, index) => (
          <TouchableOpacity
            key={index}
            style={styles.timeOptionButton}
            onPress={() => {}}
          >
            <Text style={styles.timeOptionsText}>{timeFormat(times)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.startFab}onPress={()=>{}}>
        <Text style={{color:'white',fontWeight:'bold',fontSize:25}}>{isRunning ? 'Paused' : 'Start'}</Text>
      </TouchableOpacity>

      <TouchableOpacity  style={styles.backFab} onPress={onBack}>
        <Text style={{color:'white',fontWeight:'bold',fontSize:25}}>Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "hsl(259, 82%, 22%)",
    alignItems: "center",
    color: "white",
  },
  timerText: {
    fontWeight: "bold",
    color: "white",
    fontSize: 50,
    marginTop: 50,
  },
  subTitle: {
    fontSize: 20,
    color: "white",
    marginTop: 20,
  },
  focusTask: {
    color: "white",
    fontSize: 30,
    marginTop: 20,
    fontWeight: "bold",
  },
  timeOption: {
    flexDirection: "row",
    marginTop: 30,
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timeOptionButton: {
    width: 100,
    height: 100,
    borderWidth: 1,
    borderRadius: 50,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  timeOptionsText: {
    color: "white",
    fontSize: 18,
  },
  startFab:{
    height:150,
    width:150,
    borderWidth:2,
    borderRadius:75,
    borderColor:'white',
    alignItems:'center',
    justifyContent:'center',
    marginTop:50,
    backgroundColor:'transparent',
  },
   backFab:{
    height:50,
    width:100,
    borderWidth:2,
    borderRadius:25,
    borderColor:'white',
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'transparent',
    marginTop:50
  }
});
