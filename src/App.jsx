import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { MdOutlineModeEdit } from "react-icons/md";
import { MdOutlineDelete } from "react-icons/md";
const App = () => {
  const [todo, settodo] = useState("");
  const [todos, settodos] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      const savedTodos = JSON.parse(todoString);
      settodos(savedTodos);
    }
    setTimeout(() => setLoaded(true), 0.1);
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, loaded]);
  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id);
    settodo(t[0].todo);
    let newTodos = todos.filter(item => {
      return item.id != id;
    });
    settodos(newTodos);
  }
  const handleDelete = (e, id) => {

    let newTodos = todos.filter(item => {
      return item.id != id;
    });
    // newTodos[index].isCompleted = !newTodos[index].isCompleted;
    settodos(newTodos);
  }

  const handleAdd = () => {
    settodos([...todos, { todo, id: uuidv4(), isCompleted: false }]);
    settodo("")
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }
  const handleCheckBox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    settodos(newTodos);
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  return (
    <div className='text-white overflow-x-hidden'>
      <Navbar />
      <div className="md:container mx-3 md:mx-auto py-6  bg-zinc-500 my-6 rounded-lg shadow-2xl shadow-zinc-200 px-3 min-h-[80vh] md:w-1/2">
        <h1 className='text-center p-2 font-bold text-2xl '>iTask- MAnage your tasks at 1 place</h1>
        <div className=' addTodo mb-5 flex flex-col gap-3 items-start'>
          <h1 className='font-semibold text-green-100 text-2xl'>Add To do</h1>
          <div className='flex w-full gap-2'>
            <input onChange={handleChange} placeholder=' Min 3 characters' value={todo} type="text" className='bg-zinc-100  text-black px-2 rounded-full hover:bg-zinc-300 transition-all duration-300 w-3/4 ' />
            <button disabled={todo.length < 3} onClick={handleAdd} className='  border-2 disabled:bg-blue-500 px-3 rounded-lg border-violet-300 bg-blue-500 hover:bg-blue-700 transition-all duration-300 hover:scale-[1.01]'>
              Save
            </button>
          </div>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
        <div className='h-[1px] w-full px-2 bg-zinc-300 my-1'></div>
        <h2 className='text-xl text-zinc-50'>Your To do's</h2>
        <div className="todos py-2 ">
          {todos.length === 0 && <div><h1 className='font-semibold p-3'>No to do's to display</h1> </div>}
          {todos.map(item => {

            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex flex-wrap w-full justify-between  break-words my-3 ">
              <div className='flex gap-5 w-[60%] sm:w-[70%] items-baseline overflow-x-hidden break-words'>

                <input type="checkbox" name={item.id} onChange={handleCheckBox} className="checkbox" checked={item.isCompleted} />
                <div className={`text-wrap break-words ${item.isCompleted ? "line-through" : ""} w-full`}
                >{item.todo}</div>
              </div>
              <div className="buttons mx-2 flex gap-2 h-full">
                <button onClick={(e) => { handleEdit(e, item.id) }} className='  w-7 h-7 '>
                  <MdOutlineModeEdit className='text-fuchsia-600 bg-zinc-200 w-full h-full rounded-lg hover:scale-[1.05] hover:bg-zinc-900 hover:text-fuchsia-500 transition-all duration-500' />
                </button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='  w-10 h-7  '>
                  <MdOutlineDelete className='text-sky-600 bg-zinc-200 w-full h-full rounded-lg hover:scale-[1.05] hover:bg-zinc-900 hover:text-sky-500 transition-all duration-500' />
                </button>
              </div>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App