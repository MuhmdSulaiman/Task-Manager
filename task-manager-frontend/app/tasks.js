import React, { useEffect, useState } from "react";
import { Alert, View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import API from "../api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // Add task
  const addTask = async () => {
    if (!title) return;
    try {
      await API.post("/tasks", { title });
      setTitle("");
      fetchTasks();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || err.message);
    }
  };

  // Toggle status
  const toggleTask = async (task) => {
    try {
      await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // Edit task
  const startEditTask = (task) => {
    setEditingTask(task);
    setTitle(task.title);
  };

  const saveEditTask = async () => {
    if (!title) return;
    try {
      await API.put(`/tasks/${editingTask._id}`, { title: title, completed: editingTask.completed });
      setEditingTask(null);
      setTitle("");
      fetchTasks();
    } catch (err) {
      Alert.alert("Error", err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <View style={{ padding: 20, marginTop: 40, flex: 1 }}>
      <Text style={{ fontSize: 28, marginBottom: 20, textAlign: "center", fontWeight: "bold" }}>
        My Tasks
      </Text>

      <View style={{ flexDirection: "row", marginBottom: 20 }}>
        <TextInput
          placeholder="New Task"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        {editingTask ? (
          <Button title="Save" onPress={saveEditTask} />
        ) : (
          <Button title="Add" onPress={addTask} />
        )}
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.taskCard,
              { backgroundColor: item.completed ? "#d4edda" : "#f8d7da" }, // green for completed, red for pending
            ]}
          >
            <TouchableOpacity onPress={() => toggleTask(item)} style={{ flex: 1 }}>
              <Text
                style={[
                  styles.taskText,
                  { textDecorationLine: item.completed ? "line-through" : "none" },
                ]}
              >
                {item.title}
              </Text>
              <Text style={{ color: item.completed ? "green" : "red", fontWeight: "bold" }}>
                {item.completed ? "Completed" : "Pending"}
              </Text>
            </TouchableOpacity>
            <View style={{ flexDirection: "row" }}>
              <Button title="Edit" onPress={() => startEditTask(item)} />
              <View style={{ width: 10 }} />
              <Button title="Delete" color="red" onPress={() => deleteTask(item._id)} />
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={{ textAlign: "center", marginTop: 20, color: "gray" }}>
            No tasks yet. Add one!
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
  },
  taskCard: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2, // for subtle shadow
  },
  taskText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
