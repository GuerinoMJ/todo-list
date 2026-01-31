import TodoForm from "./components/TodoForm"
import TodoHeader from "./components/TodoHeader"
import TodoList from "./components/TodoList"
import { TodoContainer } from "./components/TodoConteiner"
import { useTodo } from "./hooks/useTodo"


function App() {

  const { addTodo, toogleTodoCompleted, filteredTodos, clearCompleted, setFilter, filter, removeTodo } = useTodo();

  return (
    <TodoContainer>
      <TodoHeader></TodoHeader>

      <TodoForm addTodo={addTodo}></TodoForm>

      <TodoList
        todoList={filteredTodos}
        toogleTodoCompleted={toogleTodoCompleted}
        setFilter={setFilter}
        filter={filter}
        clearCompleted={clearCompleted}
        onRemoveTodo={removeTodo}

      ></TodoList>
    </TodoContainer>
  )
}

export default App
