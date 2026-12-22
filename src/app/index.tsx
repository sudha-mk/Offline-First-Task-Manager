
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useTasks } from "@/contexts/task-context";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  const { tasks, toggleTask, deleteTask } = useTasks();

  const [filter, setFilter] = useState("All");

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  // Delete confirmation
  const confirmDelete = (id: string) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTask(id),
        },
      ]
    );
  };

  // Open Edit Task screen
  const editTask = (id: string) => {
    router.push({
      pathname: "/edit-task",
      params: { id },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              HELLO THERE 👋
            </Text>

            <Text style={styles.heading}>
              My Tasks
            </Text>

            <Text style={styles.subtitle}>
              Stay organized and productive.
            </Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileText}>S</Text>
          </View>
        </View>

        {/* Offline Status */}
        <View style={styles.connection}>
          <View style={styles.onlineDot} />

          <Text style={styles.connectionText}>
            Offline-ready · Saved on this device
          </Text>
        </View>

        {/* Statistics */}
        <Text style={styles.sectionTitle}>
          Your Overview
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📋</Text>
            <Text style={styles.statNumber}>
              {totalTasks}
            </Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⏳</Text>
            <Text style={styles.statNumber}>
              {pendingTasks}
            </Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>✅</Text>
            <Text style={styles.statNumber}>
              {completedTasks}
            </Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        {/* Progress */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>
              Daily Progress
            </Text>

            <Text style={styles.progressPercent}>
              {progress}%
            </Text>
          </View>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <Text style={styles.progressDescription}>
            {completedTasks} of {totalTasks} tasks completed
          </Text>
        </View>

        {/* Task Header */}
        <View style={styles.taskHeader}>
          <Text style={styles.sectionTitle}>
            Today's Tasks
          </Text>

          <Text style={styles.taskCount}>
            {totalTasks} tasks
          </Text>
        </View>

        {/* Filters */}
        <View style={styles.filterContainer}>
          {["All", "Pending", "Completed"].map((item) => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              style={[
                styles.filterButton,
                filter === item && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item && styles.activeFilterText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Task List */}
        {filteredTasks.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📝</Text>

            <Text style={styles.emptyTitle}>
              No tasks found
            </Text>

            <Text style={styles.emptyDescription}>
              Add a task to get started.
            </Text>
          </View>
        ) : (
          filteredTasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              {/* Task Completion */}
              <Pressable
                style={styles.taskMain}
                onPress={() => toggleTask(task.id)}
              >
                <View
                  style={[
                    styles.checkbox,
                    task.completed && styles.checkedBox,
                  ]}
                >
                  {task.completed && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>

                <View style={styles.taskDetails}>
                  <Text
                    style={[
                      styles.taskTitle,
                      task.completed && styles.completedTitle,
                    ]}
                  >
                    {task.title}
                  </Text>

                  <Text style={styles.taskCategory}>
                    {task.category}
                  </Text>

                  {task.dueDate ? (
                    <Text style={styles.dueDate}>
                      Due: {task.dueDate}
                    </Text>
                  ) : null}
                </View>
              </Pressable>

              {/* Task Actions */}
              <View style={styles.taskActions}>
                {/* Priority */}
                <View
                  style={[
                    styles.priorityBadge,
                    task.priority === "High" && styles.highPriority,
                    task.priority === "Medium" && styles.mediumPriority,
                    task.priority === "Low" && styles.lowPriority,
                  ]}
                >
                  <Text style={styles.priorityText}>
                    {task.priority}
                  </Text>
                </View>

                {/* EDIT BUTTON */}
                <Pressable
                  onPress={() => editTask(task.id)}
                  style={styles.editButton}
                >
                  <Text style={styles.editText}>✏️</Text>
                </Pressable>

                {/* DELETE BUTTON */}
                <Pressable
                  onPress={() => confirmDelete(task.id)}
                  style={styles.deleteButton}
                >
                  <Text style={styles.deleteText}>🗑️</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}

        {/* Add Task Button */}
        <Pressable
          style={styles.addButton}
          onPress={() => router.push("/add-task")}
        >
          <Text style={styles.addButtonText}>
            + Add New Task
          </Text>
        </Pressable>

        {/* Offline Information */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.infoTitle}>
              Work without internet
            </Text>

            <Text style={styles.infoDescription}>
              Your tasks are saved locally on your device.
              You can access them even when offline.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          OfflineFirst Task Manager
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

  scrollContent: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },

  greeting: {
    color: "#8178C9",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#20213A",
    marginTop: 5,
  },

  subtitle: {
    fontSize: 13,
    color: "#85869A",
    marginTop: 5,
  },

  profile: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#6C63D9",
    alignItems: "center",
    justifyContent: "center",
  },

  profileText: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },

  connection: {
    backgroundColor: "#E8F7EF",
    padding: 13,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 27,
  },

  onlineDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#22B573",
    marginRight: 9,
  },

  connectionText: {
    color: "#248354",
    fontSize: 12,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#252640",
    marginBottom: 15,
  },

  statsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 13,
    minHeight: 112,
    elevation: 2,
  },

  statIcon: {
    fontSize: 20,
  },

  statNumber: {
    fontSize: 25,
    fontWeight: "800",
    color: "#292944",
    marginTop: 7,
  },

  statLabel: {
    fontSize: 11,
    color: "#85869A",
    marginTop: 3,
  },

  progressCard: {
    backgroundColor: "#FFFFFF",
    padding: 17,
    borderRadius: 16,
    marginBottom: 28,
    elevation: 2,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  progressTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#292944",
  },

  progressPercent: {
    fontSize: 14,
    fontWeight: "800",
    color: "#6C63D9",
  },

  progressBackground: {
    height: 8,
    backgroundColor: "#ECEBFA",
    borderRadius: 10,
    marginTop: 14,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#6C63D9",
    borderRadius: 10,
  },

  progressDescription: {
    fontSize: 11,
    color: "#85869A",
    marginTop: 10,
  },

  taskHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  taskCount: {
    fontSize: 12,
    color: "#85869A",
  },

  filterContainer: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 17,
  },

  filterButton: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },

  activeFilter: {
    backgroundColor: "#6C63D9",
  },

  filterText: {
    color: "#77788D",
    fontSize: 12,
    fontWeight: "600",
  },

  activeFilterText: {
    color: "#FFFFFF",
  },

  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    elevation: 1,
  },

  taskMain: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#B9B6D9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  checkedBox: {
    backgroundColor: "#6C63D9",
    borderColor: "#6C63D9",
  },

  checkmark: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  taskDetails: {
    flex: 1,
  },

  taskTitle: {
    color: "#292944",
    fontSize: 13,
    fontWeight: "700",
  },

  completedTitle: {
    color: "#9999A8",
    textDecorationLine: "line-through",
  },

  taskCategory: {
    color: "#9696A7",
    fontSize: 11,
    marginTop: 5,
  },

  dueDate: {
    color: "#8178C9",
    fontSize: 10,
    marginTop: 4,
  },

  taskActions: {
    alignItems: "flex-end",
    marginLeft: 5,
    gap: 8,
  },

  priorityBadge: {
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 8,
  },

  highPriority: {
    backgroundColor: "#FCE8E8",
  },

  mediumPriority: {
    backgroundColor: "#FFF2D9",
  },

  lowPriority: {
    backgroundColor: "#E7F6ED",
  },

  priorityText: {
    color: "#626276",
    fontSize: 10,
    fontWeight: "700",
  },

  // Edit button styles
  editButton: {
    padding: 3,
  },

  editText: {
    fontSize: 15,
  },

  // Delete button styles
  deleteButton: {
    padding: 3,
  },

  deleteText: {
    fontSize: 15,
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 15,
  },

  emptyIcon: {
    fontSize: 35,
  },

  emptyTitle: {
    color: "#292944",
    fontWeight: "700",
    fontSize: 16,
    marginTop: 10,
  },

  emptyDescription: {
    color: "#85869A",
    fontSize: 12,
    marginTop: 5,
  },

  addButton: {
    backgroundColor: "#6C63D9",
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 12,
    elevation: 3,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  infoCard: {
    backgroundColor: "#EFEEFF",
    padding: 15,
    borderRadius: 14,
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  infoIcon: {
    fontSize: 25,
  },

  infoTitle: {
    color: "#5149A8",
    fontSize: 13,
    fontWeight: "800",
  },

  infoDescription: {
    color: "#7773A9",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  footer: {
    color: "#A0A0B0",
    fontSize: 11,
    textAlign: "center",
    marginTop: 25,
  },
});
