export default function Overdue({ task }) {
    const isOverdue = task.dueDate && !task.isCompleted && new Date(task.dueDate) < new Date().setHours(0,0,0);
    return isOverdue;
}