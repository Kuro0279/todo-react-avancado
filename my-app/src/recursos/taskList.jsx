import { memo } from 'react'
import { useTodos } from './context';
import { TaskItem } from './taskItem';

export const TaskList = memo(function TaskList() {
  const { filtroTarefa } = useTodos();

  if (filtroTarefa.length === 0) {
    return (
      <p className="text-gray-500 text-center mt-4">
        Nenhuma tarefa encontrada.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {filtroTarefa.map((tarefa) => (
        <TaskItem key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
});