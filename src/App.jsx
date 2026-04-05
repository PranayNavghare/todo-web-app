import { useEffect, useState } from "react";
import { db } from "./firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const todosRef = collection(db, "todos");

  useEffect(() => {
    const unsub = onSnapshot(todosRef, (snapshot) => {
      setTodos(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return () => unsub();
  }, []);

  const addTodo = async () => {
    if (!todo) return;

    await addDoc(todosRef, {
      text: todo,
      completed: false,
    });

    setTodo("");
  };

  const toggle = async (t) => {
    await updateDoc(doc(db, "todos", t.id), {
      completed: !t.completed,
    });
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto bg-white p-6 shadow rounded">

        <h1 className="text-2xl font-bold mb-4">
          Todo App
        </h1>

        <div className="flex gap-2">
          <input
            className="border p-2 flex-1"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            placeholder="Add todo"
          />

          <button
            className="bg-blue-500 text-white px-4"
            onClick={addTodo}
          >
            Add
          </button>
        </div>

        <div className="mt-4">
          {todos.map((t) => (
            <div
              key={t.id}
              className="flex justify-between p-2 border-b"
            >
              <span
                onClick={() => toggle(t)}
                className={`cursor-pointer ${
                  t.completed
                    ? "line-through text-gray-400"
                    : ""
                }`}
              >
                {t.text}
              </span>

              <button
                className="text-red-500"
                onClick={() => remove(t.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;