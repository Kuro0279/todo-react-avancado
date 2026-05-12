import {
    useMemo,
    memo
} from "react"

import { useTodos } from "./context";

export const TaskItem = memo(function TaskItem({ tarefa }) {
  const { alteraTarefa, removeTarefa } = useTodos();

  return (
    <li className="flex items-center justify-between border rounded-xl p-3">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={tarefa.completo}
          onChange={() => alteraTarefa(tarefa.id)}
        />

        <span
          className={tarefa.completo ? "line-through text-gray-500" : ""}
        >
          {tarefa.text}
        </span>
      </div>

      <button
        onClick={() => removeTarefa(tarefa.id)}
        className="bg-red-500 text-white px-3 py-1 rounded-lg"
      >
        Remover
      </button>
    </li>
  );
});