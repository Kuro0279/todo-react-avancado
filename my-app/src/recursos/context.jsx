import React, { useState, useEffect, createContext, useContext, useMemo, memo } from "react";
import { TaskList } from "./taskList";
import { FilterButtons } from "./filterButtons"
import { useLocalStorage } from "./localStorage";

export const TodoContext = createContext();

export function TodoProvider({children}) {
  const [tarefas, setTarefas] = useLocalStorage("tarefas", []);
  const [filtro, setFiltro] = useState("all");

  function addTarefa(text) {
    if (!text.trim()) return;

    const novaTarefa = {
      id: Date.now(),
      text,
      completo: false
    };

    setTarefas((prev) => [...prev, novaTarefa]);
  }

  function alteraTarefa(id) {
    setTarefas((prev) =>
      prev.map((tarefa) =>
        tarefa.id == id
          ? {...tarefa, completo: !tarefa.completo}
          : tarefa
    )
  );
  }

  function removeTarefa(id) {
    setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id));
  }
  
  const filtroTarefa = useMemo(() => {
    switch (filtro) {
      case "completo":
        return tarefas.filter((tarefa) => tarefa.completo);

      case "pendente":
        return tarefas.filter((tarefa) => !tarefa.completo);

      default:
        return tarefas;
    }
  }, [tarefas, filtro]);

  return (
    <TodoContext.Provider
      value={{
        tarefas,
        addTarefa,
        alteraTarefa,
        removeTarefa,
        filtro,
        setFiltro,
        filtroTarefa
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  return useContext(TodoContext);
}