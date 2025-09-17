import React, {useContext} from "react";
import Task from "../task/Task";
import {TaskContext} from "../../../context/TaskContext";
import "./task-list.css"

const TaskList = ({ filter }) => {

    const { tasks } = useContext(TaskContext);
    const filteredTasks = tasks.filter(task => {
        if (filter === 'finished') {
            return task.completed;
        }
        if (filter === 'pending') {
            return !task.completed;
        }
        return true;
    });

    return (
        <div className="task-list">
            {filteredTasks.map(task => (
                <Task key={task.id} task={task} />
            ))}
        </div>
    );
}

export default TaskList;