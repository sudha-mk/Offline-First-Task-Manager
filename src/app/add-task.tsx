
import { useState } from "react";

import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useRouter } from "expo-router";
import { useTasks } from "@/contexts/task-context";

export default function AddTaskScreen() {
  const router = useRouter();

  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const categories = ["Study", "Work", "Personal"];
  const priorities = ["Low", "Medium", "High"];

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert(
        "Missing Information",
        "Please enter a task title."
      );
      return;
    }

    addTask({
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate: dueDate.trim(),
    });

    Alert.alert(
      "Success!",
      "Your task has been added successfully.",
      [
        {
          text: "OK",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>
            ← Back
          </Text>
        </Pressable>

        <Text style={styles.heading}>
          Add New Task
        </Text>

        <Text style={styles.subtitle}>
          Create a task and stay on track.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>✏️</Text>
          <Text style={styles.infoText}>
            Enter your task details below.
          </Text>
        </View>

        {/* Task Title */}
        <Text style={styles.label}>Task Title *</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter task title"
          placeholderTextColor="#999"
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        {/* Description */}
        <Text style={styles.label}>Description</Text>

        <TextInput
          style={[
            styles.input,
            styles.descriptionInput,
          ]}
          placeholder="Describe your task..."
          placeholderTextColor="#999"
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
        />

        {/* Category */}
        <Text style={styles.label}>Category</Text>

        <View style={styles.optionContainer}>
          {categories.map((item) => (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              style={[
                styles.optionButton,
                category === item && styles.selectedOption,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  category === item &&
                    styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Priority */}
        <Text style={styles.label}>Priority</Text>

        <View style={styles.optionContainer}>
          {priorities.map((item) => (
            <Pressable
              key={item}
              onPress={() => setPriority(item)}
              style={[
                styles.optionButton,
                priority === item && styles.selectedOption,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  priority === item &&
                    styles.selectedOptionText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Due Date */}
        <Text style={styles.label}>Due Date</Text>

        <TextInput
          style={styles.input}
          placeholder="YYYY-MM-DD (optional)"
          placeholderTextColor="#999"
          value={dueDate}
          onChangeText={setDueDate}
        />

        {/* Save Button */}
        <Pressable
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>
            Save Task
          </Text>
        </Pressable>

        <Text style={styles.footer}>
          Your tasks are stored locally on your device.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },

  content: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },

  backButton: {
    marginBottom: 20,
  },

  backText: {
    color: "#6C63D9",
    fontSize: 15,
    fontWeight: "700",
  },

  heading: {
    fontSize: 28,
    fontWeight: "800",
    color: "#252640",
  },

  subtitle: {
    fontSize: 13,
    color: "#85869A",
    marginTop: 7,
    marginBottom: 22,
  },

  infoCard: {
    backgroundColor: "#EFEEFF",
    borderRadius: 13,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 23,
  },

  infoIcon: {
    fontSize: 22,
    marginRight: 12,
  },

  infoText: {
    color: "#5149A8",
    fontSize: 13,
    fontWeight: "600",
  },

  label: {
    color: "#292944",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 9,
    marginTop: 17,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E5EF",
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    color: "#292944",
  },

  descriptionInput: {
    height: 110,
  },

  optionContainer: {
    flexDirection: "row",
    gap: 10,
    flexWrap: "wrap",
  },

  optionButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E5EF",
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 20,
  },

  selectedOption: {
    backgroundColor: "#6C63D9",
    borderColor: "#6C63D9",
  },

  optionText: {
    color: "#77788D",
    fontWeight: "600",
    fontSize: 12,
  },

  selectedOptionText: {
    color: "#FFFFFF",
  },

  saveButton: {
    backgroundColor: "#6C63D9",
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 30,
    elevation: 3,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  footer: {
    color: "#9696A7",
    fontSize: 11,
    textAlign: "center",
    marginTop: 20,
    lineHeight: 18,
  },
});
