import { View, Text, TextInput, button, Stylesheet } from "react-native";
export default function app() {
  function addTask() {
    console.log("Task added");
  }
  return (
    <view style={style.container}>
      <text style={style.title}>My Tasks</text>
      <view style={style.divider} />
      <view style={{flexDirection:"row", marginTop: 20,width:"80%",borderWidth:1,borderRadius:7,borderColor:"#b1aeae",}}>
      <TextInput placeholder="Enter a new task..." style={{flex:1,}} />
      <button title="Add Task" onPress= {addTask()} />
      </view>
    </view>
  );
}
const style = Stylesheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  divider: {
    height: 1,
    backgroundColor: "#b1aeae",
    width: "80%",
    marginTop: 20,
  },
});
