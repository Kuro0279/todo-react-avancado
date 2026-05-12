import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  memo,
} from "react";

import { 
  TodoContext, 
  TodoProvider,
  useTodos
 } from "./recursos/context.jsx";

import {
  TaskInput
} from "./recursos/taskInput.jsx";

import {
  FilterButtons
} from "./recursos/filterButtons.jsx"

import {
  TaskItem
} from "./recursos/taskItem.jsx"

import {
  TaskList
} from "./recursos/taskList.jsx"

function App() {
  return <TodoProvider><TodoApp /></TodoProvider>
}

function TodoApp() {
  return(
    <div className='min-h-screen bg-gray-100 flex items-center justify-center p-6'>
      <div className='bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl'>
        <h1 className='text-3xl font-bold mb-6 text-center'>
          Lista de Tarefas
        </h1>
        <TaskInput />
        <FilterButtons />
        <TaskList />
      </div>
    </div>
  );
}

export default App
