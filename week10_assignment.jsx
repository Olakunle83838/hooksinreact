/* ==========================================================
   WEEK 10 ASSIGNMENT — REACT HOOKS
   useState, useEffect, useRef
   ==========================================================
   Setup (run in your terminal):
   npm create vite@latest week9-hooks -- --template react
   cd week9-hooks
   npm install
   npm run dev

   Create the files below inside src/components/, then import
   and render them in App.jsx as shown at the bottom.
   ========================================================== */


/* ----------------------------------------------------------
   src/components/Counter.jsx
   Teaches: basic useState pattern
   ---------------------------------------------------------- */
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div>
      <h2>Counter</h2>
      <p>Current count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;


/* ----------------------------------------------------------
   src/components/TodoList.jsx
   Teaches: managing an array in state + controlled input
   ---------------------------------------------------------- */
import { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  const handleDelete = (indexToRemove) => {
    setTodos(todos.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>
      <h2>Todo List</h2>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter a new task"
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;


/* ----------------------------------------------------------
   src/components/ProfileCard.jsx
   Teaches: loading -> data pattern + useEffect cleanup
   ---------------------------------------------------------- */
import { useState, useEffect } from 'react';

function ProfileCard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setProfile({
        name: "Ada Lovelace",
        email: "ada@example.com",
        city: "London",
      });
      setLoading(false);
    }, 2000);

    // Cleanup: cancels the timeout if the component unmounts before
    // it fires, preventing a "state update on unmounted component" warning.
    return () => clearTimeout(timerId);
  }, []);

  return (
    <div>
      <h2>Profile Loader</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <p>Name: {profile.name}</p>
          <p>Email: {profile.email}</p>
          <p>City: {profile.city}</p>
        </div>
      )}
    </div>
  );
}

export default ProfileCard;


/* ----------------------------------------------------------
   src/components/SearchBox.jsx
   Teaches: useRef for DOM access + useRef for a
   render-count value that doesn't trigger re-renders
   ---------------------------------------------------------- */
import { useState, useRef, useEffect } from 'react';

function SearchBox() {
  const [searchText, setSearchText] = useState('');
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  // Incremented directly in the component body (not in useEffect),
  // so it updates on every render without itself causing one.
  renderCount.current = renderCount.current + 1;

  useEffect(() => {
    // Focus the input as soon as the component mounts.
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Search Box</h2>
      <input
        ref={inputRef}
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Type to search..."
      />
      <p>You typed: {searchText}</p>
      <p>Render count: {renderCount.current}</p>
    </div>
  );
}

export default SearchBox;


/* ----------------------------------------------------------
   src/App.jsx
   ---------------------------------------------------------- */
import Counter from './components/Counter';
import TodoList from './components/TodoList';
import ProfileCard from './components/ProfileCard';
import SearchBox from './components/SearchBox';

function App() {
  return (
    <div>
      <Counter />
      <TodoList />
      <ProfileCard />
      <SearchBox />
    </div>
  );
}

export default App;
