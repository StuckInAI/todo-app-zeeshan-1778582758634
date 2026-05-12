import clsx from 'clsx';
import type { TodoFilter } from '@/types';
import styles from './TodoFilters.module.css';

type TodoFiltersProps = {
  filter: TodoFilter;
  stats: { total: number; completed: number; active: number };
  onFilterChange: (filter: TodoFilter) => void;
  onClearCompleted: () => void;
};

export default function TodoFilters({ filter, stats, onFilterChange, onClearCompleted }: TodoFiltersProps) {
  const filters: TodoFilter[] = ['all', 'active', 'completed'];

  return (
    <div className={styles.container}>
      <span className={styles.count}>
        {stats.active} {stats.active === 1 ? 'item' : 'items'} left
      </span>
      
      <div className={styles.filters}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={clsx(styles.filterButton, filter === f && styles.active)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      
      {stats.completed > 0 && (
        <button
          onClick={onClearCompleted}
          className={styles.clearButton}
        >
          Clear completed
        </button>
      )}
    </div>
  );
}