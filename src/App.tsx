import { useEffect, useRef, useState } from 'react';
import './App.css';
import {
  Task,
  Priority,
  Filter,
  ContainerTODOProps,
  AddTaskProps,
  SelectTaskValueProps,
  FiltersProps,
  ListOfTasksProps
} from './types';

function ContainerTODO({}: ContainerTODOProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [selectedPriority, setSelectedPriority] = useState<Priority>("other")
  const [selectedFilter, setSelectedFilter] = useState<Filter>("all")

  useEffect(() => {
  if (tasks.length === 0) {
    if (selectedFilter !== 'all') {
      setSelectedFilter('all')
    }
    if (selectedPriority !== 'other') {
      setSelectedPriority('other')
    }
  }
  }, [tasks.length])

  const addTask = (taskText: string) => {
    if (taskText.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: taskText, 
        priority: selectedPriority
      };
      setTasks([...tasks, newTask])
    }
  }

  const deleteTask = (taskId: number) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  const handleFilterChange  = (filter: Filter) => {
    if (filter === 'delete all') {
      setTasks([])
      setSelectedPriority('other')
      setSelectedFilter('all')
    } else {
      setSelectedFilter(filter)
    }
  }

  return (
    <>
      <div className="titleToDo">
        <Title />
      </div>
      <div className="containerToDo">
        <div className="container-search">
          <div className="addTask">
            <AddTask onAddTask={addTask} />
          </div>
          <SelectTaskValue 
            selectedPriority={selectedPriority}
            onPriorityChange={setSelectedPriority}
          />
          <div className="line"></div>
          <ListOfTasks
          tasks={tasks}
          onDeleteTask={deleteTask}
          selectedFilter={selectedFilter}
          />
        </div>
        <div className="chooseFilter">
          <Filters
            selectedFilter={selectedFilter}
            onFilterChange={handleFilterChange}
          />
        </div>
      </div>
    </>
  )
}

function Title() {
  return (
    <>
      <h1>To-Do Widget</h1>
    </>
  )
}

function AddTask({ onAddTask }: AddTaskProps) {
  const [taskText, setTaskText] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const handleAddTask = () => {
    if (taskText.trim()) {
      onAddTask(taskText)
      setTaskText("")
      inputRef.current?.focus();
    } else {
      alert("Null Request!")
    }
  }

  const handleKeyPress= (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask()
    }
  }

  return (
    <>
      <input
      ref={inputRef}
      type="text"
      placeholder="Add task.."
      value={taskText}
      onChange={(e) => setTaskText(e.target.value)}
      onKeyDown={handleKeyPress}
      />
      <button onClick={handleAddTask}>Add</button>
    </>
  )
}

function SelectTaskValue({ selectedPriority, onPriorityChange }: SelectTaskValueProps) {
  return (
    <>
      <div className="choice">
        <input
        className="checking"
        type="radio"
        name="priority"
        id="important"
        checked={selectedPriority === 'important'}
        onChange={() => onPriorityChange('important')}
        />
        <label htmlFor="important" className="important-text">important</label>
        
        <input
        className="checking"
        type="radio"
        name="priority"
        id="today"
        checked={selectedPriority === 'today'}
        onChange={() => onPriorityChange('today')}
        />
        <label htmlFor="today" className="today-text">today</label>
        
        <input
        className="checking"
        type="radio"
        name="priority"
        id="other"
        checked={selectedPriority === 'other'}
        onChange={() => onPriorityChange('other')}
        />
        <label htmlFor="other" className="other-text">other</label>
      </div>
    </>
  )
}

function Filters({ selectedFilter, onFilterChange }: FiltersProps) {
  const handleFilterChange = (filter: Filter) => {
    if (filter === 'delete all') {
      onFilterChange(filter)
    } else {
      onFilterChange(filter)
    }
  }

  return (
    <>
    <div className="filter">
      <div>
        <input
        className="checkingFilter"
        type="radio"
        name="filter"
        id="importantFilter"
        checked={selectedFilter === 'important'}
        onChange={() => onFilterChange('important')}
        />
        <label htmlFor="importantFilter" className="important-text">important</label>
      </div>
      <div>
        <input
        className="checkingFilter"
        type="radio"
        name="filter"
        id="todayFilter"
        checked={selectedFilter === 'today'}
        onChange={() => onFilterChange('today')}
        />
        <label htmlFor="todayFilter" className="today-text">today</label>
      </div>
      <div>
        <input
        className="checkingFilter"
        type="radio"
        name="filter"
        id="otherFilter"
        checked={selectedFilter === 'other'}
        onChange={() => onFilterChange('other')}
        />
        <label htmlFor="otherFilter" className="other-text">other</label>
      </div>
      <div>
        <input 
        className="checkingFilter"
        type="radio"
        name="filter"
        id="allFilter"
        checked={selectedFilter === 'all'}
        onChange={() => onFilterChange('all')}
        />
        <label htmlFor="allFilter" className="all-text">all</label>
      </div>
      <div className="hidden-delete">
        <input 
        className="checkingFilter"
        type="radio"
        name="filter"
        id="DeleteAll"
        checked={selectedFilter === 'delete all'}
        onChange={() => handleFilterChange('delete all')}
        />
        <label htmlFor="DeleteAll" className="delete-text">delete all</label>
      </div>
    </div>
    </>
  )
}

function ListOfTasks({ tasks, onDeleteTask, selectedFilter }: ListOfTasksProps) {
  const filterTasks = tasks.filter(task => {
     switch(selectedFilter) {
      case 'important':
        return task.priority === 'important';
      case 'today':
        return task.priority === 'today';
      case 'other':
        return task.priority === 'other';
      case 'all':
        return true;
      case 'delete all':
        return true;
      default:
        return true;
    }
  })

  return (
    <>
      <div className="output">
        {}
        {filterTasks.map(task => (
          <div key={task.id} className={`task ${task.priority}-task`}>
            <span>{task.text}</span>
            <button
            className='delete-btn'
            onClick={() => onDeleteTask(task.id)}
            >Delete</button>
          </div>
        ))}
      </div>
    </>
  )
}

function App() {
  return (
    <>
      <ContainerTODO />
    </>
  )
  
}

export default App