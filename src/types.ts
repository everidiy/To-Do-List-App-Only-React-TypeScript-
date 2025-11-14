export type Priority = 'important' | 'today' | 'other';
export type Filter = 'important' | 'today' | 'other' | 'all' | 'delete all';

export interface Task {
    id: number;
    text: string;
    priority: Priority;
}

export interface ContainerTODOProps {}

export interface AddTaskProps {
    onAddTask: (taskText: string) => void;
}

export interface SelectTaskValueProps {
    selectedPriority: Priority;
    onPriorityChange: (priority: Priority) => void;
}

export interface FiltersProps {
    selectedFilter: Filter;
    onFilterChange: (filter: Filter) => void;
}

export interface ListOfTasksProps {
  tasks: Task[];
  onDeleteTask: (taskId: number) => void;
  selectedFilter: Filter;
}