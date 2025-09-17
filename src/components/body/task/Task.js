import React, { useContext } from "react";
import {TaskContext} from "../../../context/TaskContext";
import "./task.css";

const Task = ({ task }) => {
    const { dispatch } = useContext(TaskContext);

    const handleToggle = () => {
        dispatch({ type: 'TOGGLE_TASK', payload: task.id });
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={handleToggle}
            />
            <span>{task.text}</span>
        </div>
    );
}

export default Task;