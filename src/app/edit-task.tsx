
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTasks } from "@/contexts/task-context";

export default function EditTaskScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, updateTask } = useTasks();

  const task = tasks.find((item) => item.id === id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCategory(task.category);
      setPriority(task.priority);
      setDueDate(task.dueDate);
    }
  }, [task?.id]);

  const saveChanges = () => {
    if (!task) {
      Alert.alert("Error", "Task not found.");
      return;
    }

    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter a task title.");
      return;
    }

    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate: dueDate.trim(),
    });

    Alert.alert("Success", "Task updated successfully!", [
      {
        text: "OK",
        onPress: () => router.back(),
      },
    ]);
  };

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Task not found</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Edit Task</Text>
      <Text style={styles.subtitle}>Update your task details</Text>

      <Text style={styles.label}>Task Title *</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter task title"
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.description]}
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description"
        multiline
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.options}>
        {["Study", "Work", "Personal"].map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.option,
              category === item && styles.selectedOption,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                category === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Priority</Text>
      <View style={styles.options}>
        {["Low", "Medium", "High"].map((item) => (
          <Pressable
            key={item}
            onPress={() => setPriority(item)}
            style={[
              styles.option,
              priority === item && styles.selectedOption,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                priority === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Due Date</Text>
      <TextInput
        style={styles.input}
        value={dueDate}
        onChangeText={setDueDate}
        placeholder="YYYY-MM-DD"
      />

      <Pressable style={styles.button} onPress={saveChanges}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </Pressable>

      <Pressable style={styles.cancelButton} onPress={() => router.back()}>
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F7F8FC",
    padding: 22,
    paddingTop: 55,
  },
  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#252640",
  },
  subtitle: {
    color: "#85869A",
    marginTop: 6,
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#292944",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E2EE",
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: "#292944",
  },
  description: {
    height: 100,
    textAlignVertical: "top",
  },
  options: {
    flexDirection: "row",
    gap: 9,
    flexWrap: "wrap",
  },
  option: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E2EE",
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  selectedOption: {
    backgroundColor: "#6C63D9",
    borderColor: "#6C63D9",
  },
  optionText: {
    color: "#626276",
    fontWeight: "600",
  },
  selectedText: {
    color: "#FFFFFF",
  },
  button: {
    backgroundColor: "#6C63D9",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  cancelButton: {
    padding: 15,
    alignItems: "center",
  },
  cancelText: {
    color: "#77788D",
    fontWeight: "700",
  },
});
