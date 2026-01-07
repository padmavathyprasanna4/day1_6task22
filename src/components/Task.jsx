import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { incrementRTK, decrementRTK, resetRTK, addUserRTK } from "../features/TaskSlice";

export default function Task() {
  const dispatch = useDispatch();
  const { counter, users } = useSelector((state) => state.task);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const onAddUser = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    dispatch(
      addUserRTK({
        id: crypto.randomUUID(),
        name: name.trim(),
        email: email.trim(),
      })
    );

    setName("");
    setEmail("");
  };

  return (
    <div style={{ padding: 16, maxWidth: 520, margin: "0 auto", fontFamily: "Arial" }}>
      <h2>Redux Actions & Reducers Task</h2>

      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8, marginBottom: 16 }}>
        <h3>Counter</h3>
        <p style={{ fontSize: 20 }}>Value: <b>{counter}</b></p>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => dispatch(incrementRTK())}>INCREMENT</button>
          <button onClick={() => dispatch(decrementRTK())}>DECREMENT</button>
          <button onClick={() => dispatch(resetRTK())}>RESET</button>
        </div>
      </section>

      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Add User (payload)</h3>

        <form onSubmit={onAddUser} style={{ display: "grid", gap: 8 }}>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">ADD_USER</button>
        </form>

        <div style={{ marginTop: 12 }}>
          <h4>Users</h4>
          {users.length === 0 ? (
            <p>No users yet.</p>
          ) : (
            <ul>
              {users.map((u) => (
                <li key={u.id}>
                  <b>{u.name}</b> — {u.email}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
