# Todo App

A modern, feature-rich todo application built with vanilla JavaScript, featuring project management, localStorage persistence, and a beautiful UI.

## Features

### ✅ Core Functionality
- **Todo Management**: Create, edit, delete, and mark todos as complete
- **Project Organization**: Organize todos into different projects
- **Priority Levels**: Set todos as Low, Medium, or High priority with visual indicators
- **Due Dates**: Set and track due dates for todos
- **Descriptions & Notes**: Add detailed descriptions and notes to todos
- **Checklist Support**: Add checklist items to todos (structure ready)

### 🎨 User Interface
- **Modern Design**: Clean, responsive interface inspired by popular todo apps
- **Project Sidebar**: Easy navigation between projects
- **Priority Color Coding**: Visual indicators for different priority levels
- **Hover Effects**: Smooth animations and transitions
- **Empty States**: Helpful messages when projects are empty

### 💾 Data Persistence
- **LocalStorage**: All data persists between browser sessions
- **Automatic Saving**: Changes are saved automatically
- **Data Recovery**: App gracefully handles missing or corrupted data

## How to Use

### Getting Started
1. **Install dependencies**: `npm install`
2. **Start development server**: `npm run dev`
3. **Build for production**: `npm run build`

### Using the App

#### Projects
- **Default Project**: All todos start in the "Default" project
- **Create New Project**: Click "Add Project" in the sidebar
- **Switch Projects**: Click on any project name in the sidebar

#### Todos
- **Add Todo**: Click "Add Todo" and fill out the form
- **Required Fields**: Title and due date are required
- **Optional Fields**: Description, priority, and notes are optional
- **Complete Todo**: Click the circle button (○) to mark as complete
- **Edit Todo**: Click "Edit" to modify todo details
- **Delete Todo**: Click "×" to delete (with confirmation)

#### Priority Levels
- **Low**: Green border (relaxed)
- **Medium**: Yellow border (moderate)
- **High**: Red border (urgent)

## Technical Implementation

### Architecture
The app follows a modular architecture with clear separation of concerns:

```
src/
├── index.js          # Main application entry point
├── todo.js           # Todo logic and project management
├── dom.js            # DOM manipulation and UI updates
├── storage.js        # LocalStorage persistence
├── style.css         # Styling and visual design
└── index.html        # HTML structure
```

### Key Modules

#### `todo.js` - Business Logic
- **Todo Factory**: Creates todo objects with validation
- **Project Manager**: Handles project operations
- **Date Handling**: Uses `date-fns` for date formatting

#### `dom.js` - User Interface
- **Project Rendering**: Displays project list
- **Todo Rendering**: Shows todos with actions
- **Form Handling**: Manages add/edit forms
- **Event Listeners**: Handles user interactions

#### `storage.js` - Data Persistence
- **Save Projects**: Stores data in localStorage
- **Load Projects**: Retrieves and validates data
- **Fallback Handling**: Provides default data if storage is empty

### Data Structure

#### Todo Object
```javascript
{
  title: "string",           // Required
  description: "string",     // Optional
  dueDate: "YYYY-MM-DD",     // Required
  priority: "low|medium|high", // Optional
  notes: "string",           // Optional
  checklist: [],             // Future feature
  completed: false           // Auto-generated
}
```

#### Project Object
```javascript
{
  name: "string",            // Project name
  todos: [TodoObject]        // Array of todos
}
```

## Technologies Used

- **Vanilla JavaScript**: No frameworks, pure ES6+
- **Webpack**: Module bundling and development server
- **date-fns**: Modern date utility library
- **LocalStorage API**: Client-side data persistence
- **CSS3**: Modern styling with flexbox and animations

## Future Enhancements

- [ ] Checklist functionality
- [ ] Due date notifications
- [ ] Todo categories/tags
- [ ] Search and filter
- [ ] Export/import functionality
- [ ] Dark mode theme
- [ ] Keyboard shortcuts

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development

### Project Structure
```
todo-app/
├── src/              # Source files
├── dist/             # Built files (generated)
├── package.json      # Dependencies and scripts
├── webpack.config.js # Webpack configuration
└── README.md         # This file
```

### Available Scripts
- `npm run dev`: Start development server with hot reload
- `npm run build`: Build for production
- `npm test`: Run tests (placeholder)

### LocalStorage Inspection
To inspect stored data in browser DevTools:
1. Open DevTools (F12)
2. Go to Application tab
3. Click on Local Storage
4. Select your domain
5. View the "projects" key

## Assignment Requirements Met

✅ **Todo Objects**: Factory pattern with properties (title, description, dueDate, priority, notes, checklist)

✅ **Project Management**: Default project + ability to create new projects

✅ **Separation of Concerns**: Logic, DOM, and storage in separate modules

✅ **User Interface**: View projects, todos, expand details, delete todos

✅ **External Libraries**: date-fns for date handling

✅ **LocalStorage Persistence**: Automatic saving and loading with error handling

✅ **Modern UI**: Inspired by Todoist, Things, and any.do

The app successfully meets all assignment requirements while providing a polished, user-friendly experience! 