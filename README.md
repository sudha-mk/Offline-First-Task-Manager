# RabTech Mobile App Development – Offline-First Mobile Product Slice

**Intern:** Sudha M  
**Intern ID:** `RAB-2026-D7603EE637`  
**Project:** Offline-First Task Manager  
**Technology:** React Native, Expo, TypeScript  
**Audited Public Portal:** [Anna University](https://www.annauniv.edu/)

## 1. Repository Architecture

The project follows a modular architecture that separates navigation, reusable UI components, application state, and local data persistence.

```text
Mobile App Development Project/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── add-task.tsx
│   │   ├── edit-task.tsx
│   │   └── explore.tsx
│   │
│   ├── components/
│   │   └── Reusable UI Components
│   │
│   ├── constants/
│   │   └── Application Constants
│   │
│   ├── contexts/
│   │   └── task-context.tsx
│   │
│   ├── hooks/
│   │   └── Custom React Hooks
│   │
│   └── global.css
│
├── assets/
│   └── Images and Static Assets
│
├── scripts/
│   └── Development Scripts
│
├── .vscode/
├── .gitignore
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── LICENSE
```

## 2. Module Boundaries

The application is divided into independent modules with clearly defined responsibilities.

| Module | Responsibility |
|---|---|
| App / Navigation | Handles screen navigation and application layout using Expo Router. |
| Task Management | Supports creating, viewing, editing, and deleting tasks. |
| UI Components | Contains reusable interface components. |
| Context Management | Maintains and shares task state using React Context. |
| Local Storage | Persists task information on the device using AsyncStorage. |
| Hooks | Provides reusable application logic. |
| Constants | Stores shared application configuration and constant values. |
| Assets | Contains static resources used by the application. |

### Module Interaction

```text
          User Interface
                |
                v
       Expo Router Screens
                |
                v
        Task Management
                |
                v
         Task Context
                |
                v
       Local Data Storage
          (AsyncStorage)
                |
                v
       Persistent Task Data
```

### Architectural Principles

- **Separation of Concerns:** Each module has a specific responsibility.
- **Reusability:** Shared UI and application logic can be reused.
- **Maintainability:** Changes can be made within individual modules.
- **Offline-First Design:** Core task operations do not require internet connectivity.
- **Data Persistence:** Task information remains saved after restarting the application.

## 3. Local Development Setup

### Prerequisites

Install the following before running the project:

- Node.js (LTS version)
- npm
- Visual Studio Code
- Expo Go mobile application or an Android emulator

### Step 1 – Clone the Repository

```bash
git clone https://github.com/sudha-mk/Offline-First-Task-Manager.git
```

### Step 2 – Navigate to the Project

```bash
cd Offline-First-Task-Manager
```

### Step 3 – Install Dependencies

```bash
npm install
```

### Step 4 – Start the Development Server

```bash
npx expo start
```

### Step 5 – Run the Mobile Application

- Scan the QR code using Expo Go.
- Alternatively, press `A` to launch an available Android emulator.
- Use the application to create, edit, view, and delete tasks.

### Step 6 – Verify Offline Functionality

1. Launch the application.
2. Create and save a task.
3. Enable Airplane Mode.
4. Close and reopen the application.
5. Verify that the saved task is still available.
6. Test editing and deleting tasks while offline.

## 4. Technology Stack

| Technology | Usage |
|---|---|
| React Native | Mobile application interface |
| Expo | Development environment |
| TypeScript | Type-safe application development |
| Expo Router | File-based navigation |
| React Context API | Shared task state |
| AsyncStorage | Local persistent storage |
| CSS | Styling |

## 5. Project Outcome

The project demonstrates an offline-first mobile task management solution with local data persistence and essential task operations. It is structured to support future improvements and additional modules.

