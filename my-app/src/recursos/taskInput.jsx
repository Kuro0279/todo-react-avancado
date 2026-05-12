import { useState } from "react";
import { useTodos } from "./context";

export function TaskInput() {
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