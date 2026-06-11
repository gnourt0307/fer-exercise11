import { useState } from "react";

function FormRow({ label, children }) {
  return (
    <div>
      <label>{label}: </label>
      {children}
    </div>
  );
}

function TodoItem({ item, onDelete }) {
  return (
    <li>
      {item.text} <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
}

function FrameworkItem({ name }) {
  return <li>{name}</li>;
}

function FrameworkSearch({ frameworks }) {
  const [searchText, setSearchText] = useState("");

  const filteredFrameworks = frameworks.filter((framework) =>
    framework.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <section>
      <div>
        <label>Search: </label>
        <input
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

      <ul>
        {filteredFrameworks.map((framework) => (
          <FrameworkItem key={framework} name={framework} />
        ))}
      </ul>
    </section>
  );
}

function App() {
  const [todoText, setTodoText] = useState("");
  const [todos, setTodos] = useState([]);
  const [firstNumber, setFirstNumber] = useState(5);
  const [secondNumber, setSecondNumber] = useState(4);
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState(9);
  const frameworks = [
    "React",
    "NodeJs",
    "MongoDB",
    "Express",
    "Angular",
    "VueJs",
  ];

  function addTodo(event) {
    event.preventDefault();

    const trimmedText = todoText.trim();

    if (!trimmedText) {
      return;
    }

    setTodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        text: trimmedText,
      },
    ]);
    setTodoText("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function computeResult(event) {
    event.preventDefault();

    const first = Number(firstNumber);
    const second = Number(secondNumber);

    if (operator === "+") {
      setResult(first + second);
      return;
    }

    if (operator === "-") {
      setResult(first - second);
      return;
    }

    if (operator === "*") {
      setResult(first * second);
      return;
    }

    if (second === 0) {
      setResult("Cannot divide by zero");
      return;
    }

    setResult(first / second);
  }

  return (
    <main style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
      <section>
        <form onSubmit={addTodo}>
          <input
            type="text"
            value={todoText}
            onChange={(event) => setTodoText(event.target.value)}
          />
          <button type="submit">Add List</button>
        </form>

        <h1>List of Items</h1>

        <ul>
          {todos.map((todo) => (
            <TodoItem key={todo.id} item={todo} onDelete={deleteTodo} />
          ))}
        </ul>
      </section>

      <section>
        <form onSubmit={computeResult}>
          <FormRow label="First">
            <input
              type="number"
              value={firstNumber}
              onChange={(event) => setFirstNumber(event.target.value)}
            />
          </FormRow>

          <FormRow label="Second">
            <input
              type="number"
              value={secondNumber}
              onChange={(event) => setSecondNumber(event.target.value)}
            />
          </FormRow>

          <FormRow label="Operator">
            <select
              value={operator}
              onChange={(event) => setOperator(event.target.value)}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
          </FormRow>

          <div>
            <label>&nbsp;</label>
            <button type="submit">Compute</button>
          </div>

          <FormRow label="Result">
            <input type="text" value={result} readOnly />
          </FormRow>
        </form>
      </section>

      <FrameworkSearch frameworks={frameworks} />
    </main>
  );
}

export default App;
