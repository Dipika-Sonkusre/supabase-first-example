import { useState, useEffect } from "react";
import { supabase } from "./utils/supabase";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    async function getTodos() {
      const { data, error } = await supabase.from("Users").select("*");

      if (error) {
        console.error("Supabase Error:", error);
        return;
      }

      console.log("Users:", data);
      setTodos(data);
    }

    getTodos();
  }, []);

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.name}</li>
      ))}
    </ul>
  );
}
