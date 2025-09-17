import React, { createContext, useReducer } from 'react';

// 1. Definindo o Reducer
// O reducer é uma função pura que recebe o estado atual e uma ação, e retorna o novo estado.
const taskReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TASK':
            // Adiciona uma nova tarefa à lista.
            // A nova tarefa tem um id único (usando a data), o texto e o status 'pendente'.
            // É importante retornar um novo array (imutabilidade) para que o React detecte a mudança.
            return [...state, { id: Date.now(), text: action.payload, completed: false }];
        case 'TOGGLE_TASK':
            // Altera o status 'completed' de uma tarefa específica.
            // Mapeamos o array de tarefas. Se o id da tarefa for o mesmo do payload,
            // criamos um novo objeto para essa tarefa com o 'completed' invertido.
            // Caso contrário, retornamos a tarefa sem modificação.
            return state.map(task =>
                task.id === action.payload ? { ...task, completed: !task.completed } : task
            );
        default:
            return state;
    }
};

// 2. Criando o Contexto
export const TaskContext = createContext();

// 3. Criando o Provider
// O Provider é um componente que envolve a árvore de componentes que precisam
// ter acesso ao estado global.
export const TaskProvider = ({ children }) => {
    // useReducer recebe o reducer e o estado inicial, e retorna o estado atual e a função dispatch.
    const [tasks, dispatch] = useReducer(taskReducer, []);

    return (
        <TaskContext.Provider value={{ tasks, dispatch }}>
            {children}
        </TaskContext.Provider>
    );
};