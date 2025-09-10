"use client";

import AddTodoForm from "@/components/add-todo-form";
import TodoItem from "@/components/todo-item";
import TodoStats from "@/components/todo-stats";
import { useTodoStore } from "@/lib/todo-store";
import { useEffect } from "react";

export default function Home() {
  const todos = useTodoStore((state) => state.todos);
  const fetchTodos = useTodoStore((state) => state.fetchTodos);
  const isLoading = useTodoStore((state) => state.isLoading);
  const error = useTodoStore((state) => state.error);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-6">Todo App</h1>
        <AddTodoForm />
        <TodoStats />

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
            Error: {error}
          </div>
        )}

        {isLoading && todos.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            ⏳ Loading todos...
          </div>
        ) : (
          <div className="space-y-2">
            {todos.length === 0 ? (
              <p className="text-center text-gray-500">No todos</p>
            ) : (
              todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
            )}
          </div>
        )}
      </div>
    </div>
  );
}
