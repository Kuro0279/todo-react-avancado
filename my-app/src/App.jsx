import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  memo,
} from "react";

function App() {
  return <TodoProvider><TodoApp /></TodoProvider>
}

//
//
//

const TodoContext = createContext();

function TodoProvider({children}) {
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
    setTarefas((prev) => prev.filtro((tarefa) => tarefa.id !== id));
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

function useTodos() {
  return useContext(TodoContext);
}

//
//
//

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const salvo = localStorage.getItem(key);

    return salvo ? JSON.parse(salvo) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

//
//
//

function TodoApp() {
  return(
    <div className='min-h-screen bg-gray-100 flex items-center justify-center p-6'>
      <div className='bg-white shadow-xl rounded-2x1 p-6 w-full max-w-xl'>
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

function TaskInput() {
  const [text, setText] = useState("");
  const { addTarefa } = useTodos();

  function handleSubmit(e) {
    e.preventDefault();

    addTarefa(text);
    setText("");
  }

  return(
    <form onSubmit={handleSubmit} className='flex gap-2 mb-4'>
      <input
        type='text'
        placeholder='Digite sua tarefa à adicionar'
        value={text}
        onChange={(e) => setText(e.target.value)}
        className='flex-1 border rounded-lg px-3 py-2'
      />

      <button
      type='submit'
      className='bg-black text-white px-4 py-2 rounded-lg'>
        Adicionar
      </button>
    </form>
  );
}

//
//
//

function FilterButtons() {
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

//
//
//

const TaskList = memo(function TaskList() {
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

//
//
// 

const TaskItem = memo(function TaskItem({ tarefa }) {
  const { alteraTarefa, removeTask } = useTodos();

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
        onClick={() => removeTask(tarefa.id)}
        className="bg-red-500 text-white px-3 py-1 rounded-lg"
      >
        Remover
      </button>
    </li>
  );
});


export default App
