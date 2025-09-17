import React, {useState, useContext} from "react";
import TaskList from "./task-list/TaskList";
import { TaskContext } from "../../context/TaskContext.js";
import "./body.css";

const Body = () => {

    const [taskText, setTaskText] = useState('');
    const [filter, setFilter] = useState('alls');
    const { dispatch } = useContext(TaskContext);

    const handleAddTask = (e) => {
        e.preventDefault();
        if (taskText.trim() === '') return;

        dispatch({ type: 'ADD_TASK', payload: taskText });
        setTaskText('');
    };

    return (
        <>
            <section className="App-filter">
                <form onSubmit={handleAddTask} className="task-form">
                    <input
                        type="text"
                        value={taskText}
                        onChange={(e) => setTaskText(e.target.value)}
                        placeholder="Adicione uma nova tarefa"
                    />
                    <button type="submit">Adicionar</button>
                </form>
                <div className="filter-buttons">
                    <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>Todas</button>
                    <button onClick={() => setFilter('pending')} className={filter === 'pending' ? 'active' : ''}>Pendentes</button>
                    <button onClick={() => setFilter('finished')} className={filter === 'finished' ? 'active' : ''}>Concluídas</button>
                </div>
            </section>
            <TaskList filter={filter} />
        </>
    );
}

export default Body;