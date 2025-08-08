// Interface defining the shape of a Task object
interface Task {
    id: number;
    title: string;
    completed: boolean;
    priority: 'low' | 'medium' | 'high';  // Union type - only these values allowed
    createdAt: Date;
}

// Generic function for filtering any array by a condition
function filterItems<T>(items: T[], predicate: (item: T) => boolean): T[] {
    return items.filter(predicate);
}

// Class with type annotations demonstrating OOP with TypeScript
class TaskManager {
    private tasks: Task[] = [];  // Private property with explicit type
    private nextId: number = 1;

    // Method with typed parameters and return type
    addTask(title: string, priority: Task['priority']): Task {
        const newTask: Task = {
            id: this.nextId++,
            title,
            completed: false,
            priority,
            createdAt: new Date()
        };
        
        this.tasks.push(newTask);
        return newTask;
    }

    // Method demonstrating error prevention
    toggleTask(id: number): Task | null {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            return task;
        }
        return null;  // TypeScript ensures we handle the "not found" case
    }

    // Using generics to filter tasks
    getTasksByStatus(completed: boolean): Task[] {
        return filterItems(this.tasks, task => task.completed === completed);
    }

    getAllTasks(): Task[] {
        return [...this.tasks];  // Return copy to prevent external mutation
    }

    getTaskStats(): { total: number; completed: number; pending: number } {
        const total = this.tasks.length;
        const completed = this.getTasksByStatus(true).length;
        return {
            total,
            completed,
            pending: total - completed
        };
    }
}

// Main demo function
function runDemo(): void {
    const manager = new TaskManager();

    console.log("=== Minimal TypeScript Task Manager ===");
    console.log("Demonstrating core TypeScript features\n");

    // Add some tasks
    console.log("📝 Adding sample tasks...");
    manager.addTask("Learn TypeScript interfaces", "high");
    manager.addTask("Build a CLI application", "medium");
    manager.addTask("Write unit tests", "low");

    // Display all tasks
    console.log("\n🗂️  All Tasks:");
    manager.getAllTasks().forEach(task => {
        const status = task.completed ? "✅" : "⭕";
        const date = task.createdAt.toLocaleDateString();
        console.log(`${status} [${task.id}] [${task.priority.toUpperCase()}] ${task.title} (${date})`);
    });

    // Mark first task as completed
    console.log("\n🔄 Marking first task as completed...");
    const updatedTask = manager.toggleTask(1);
    if (updatedTask) {
        console.log(`✅ Completed: ${updatedTask.title}`);
    }

    // Show completed tasks
    console.log("\n✅ Completed Tasks:");
    const completedTasks = manager.getTasksByStatus(true);
    if (completedTasks.length === 0) {
        console.log("   No completed tasks");
    } else {
        completedTasks.forEach(task => {
            console.log(`   - ${task.title}`);
        });
    }

    // Show pending tasks
    console.log("\n⭕ Pending Tasks:");
    const pendingTasks = manager.getTasksByStatus(false);
    if (pendingTasks.length === 0) {
        console.log("   No pending tasks");
    } else {
        pendingTasks.forEach(task => {
            console.log(`   - ${task.title} (${task.priority})`);
        });
    }

    // Show statistics
    console.log("\n📊 Statistics:");
    const stats = manager.getTaskStats();
    console.log(`   Total: ${stats.total}`);
    console.log(`   Completed: ${stats.completed}`);
    console.log(`   Pending: ${stats.pending}`);

    // Demonstrate error prevention
    console.log("\n❌ TypeScript Error Prevention:");
    console.log("The following would cause compile-time errors:");
    console.log('   manager.addTask("Invalid", "wrong-priority");  // ❌ Invalid priority');
    console.log('   manager.toggleTask("not-a-number");           // ❌ Wrong parameter type');
    console.log('   task.nonExistentProperty = "value";           // ❌ Property doesn\'t exist');

    console.log("\n✨ TypeScript Features Demonstrated:");
    console.log("   • Interfaces - Task structure definition");
    console.log("   • Type annotations - Method parameters and returns");
    console.log("   • Generics - filterItems<T> function");
    console.log("   • Union types - Priority values ('low' | 'medium' | 'high')");
    console.log("   • Error prevention - Compile-time type checking");
    console.log("   • Null safety - toggleTask return type handling");
    console.log("   • Private properties - Encapsulation in TaskManager class");
    console.log("   • Array spread - Preventing external mutation");

    console.log("\n🎓 Try modifying the code to see TypeScript in action!");
}

// Run the demo
runDemo();

// Export for potential use as a module
export { Task, TaskManager, filterItems };