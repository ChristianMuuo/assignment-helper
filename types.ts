
export interface Task {
  id: string;
  title: string;
  description: string;
}

export interface Assignment {
  id: number;
  title: string;
  tasks: Task[];
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
}
