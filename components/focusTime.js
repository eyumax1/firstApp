import { View, Text, StyleSheet,TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";

export default function FocusTime({ focusTask, onBack }) {
  const times = [600, 900, 1200];
  const [isRunning, setIsRunning] = useState(false);
  useEffect(()=>{

  },)
  return (

    <SafeAreaView>

      <Text></Text>
      <Text></Text>
      <Text></Text>

      <View />

      <View>
        <Text>{focusTask}</Text>
      </View>

      <TouchableOpacity>
        <Text>Start</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBack}>
        <Text>Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({});
