import { useState } from 'react';
import { Check, X, Edit2, Save } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText);
    }
    setIsEditing(!isEditing);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={styles.item}>
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(styles.checkbox, todo.completed && styles.checked)}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed && <Check size={16} />}
      </button>
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className={styles.editInput}
          autoFocus
        />
      ) : (
        <span className={clsx(styles.text, todo.completed && styles.completed)}>
          {todo.text}
        </span>
      )}
      
      <div className={styles.actions}>
        <button
          onClick={handleEdit}
          className={styles.actionButton}
          aria-label={isEditing ? 'Save edit' : 'Edit todo'}
        >
          {isEditing ? <Save size={16} /> : <Edit2 size={16} />}
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className={clsx(styles.actionButton, styles.deleteButton)}
          aria-label="Delete todo"
        >
          <X size={16} />
        </button>
      </div>
    </li>
  );
}