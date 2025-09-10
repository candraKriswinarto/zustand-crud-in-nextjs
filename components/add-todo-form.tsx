"use client";

import { useTodoStore } from "@/lib/todo-store";
import { KeyboardEvent, useState } from "react";

export default function AddTodoForm() {
  const [input, setInput] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);
  const isLoading = useTodoStore((state) => state.isLoading);

  const handleSubmit = () => {
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleSubmit();
    }
  };

  return (
    <div className="mb-6 flex gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        type="text"
        className="flex-1 px-4 py-2 border rounded-lg"
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading || !input.trim()}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-200"
      >
        ➕
      </button>
    </div>
  );
}
