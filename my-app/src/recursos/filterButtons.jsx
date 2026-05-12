import React, { memo } from "react";
import { TaskItem } from "./taskItem";
import { useTodos } from "./context";

export function FilterButtons() {
  const { filtro, setFiltro } = useTodos();

  const filtros = [
    { key: "all", label: "Todas" },
    { key: "completo", label: "Concluídas" },
    { key: "pendente", label: "Pendentes" },
  ];

  return (
    <div className="flex gap-2 mb-4">
      {filtros.map((item) => (
        <button
          key={item.key}
          onClick={() => setFiltro(item.key)}
          className={`px-3 py-2 rounded-lg border ${
            filtro === item.key ? "bg-black text-white" : "bg-white"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}