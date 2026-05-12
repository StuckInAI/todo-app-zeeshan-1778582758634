import TodoApp from '@/components/TodoApp';
import styles from './HomePage.module.css';

export default function HomePage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Todo App</h1>
      <TodoApp />
    </div>
  );
}