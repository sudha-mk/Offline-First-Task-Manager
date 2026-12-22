import { Stack } from "expo-router";
import { TaskProvider } from "../contexts/task-context";

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </TaskProvider>
  );
}
