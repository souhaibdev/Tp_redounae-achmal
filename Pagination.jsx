import styles from './Pagination.module.css';

export default function Pagination({ page, totalPages, setPage }) {
  return (
    <div className={styles.paginationContainer}>
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className={`${styles.button} ${page === 1 ? styles.disabled : ''}`}
      >
        Précédent
      </button>

      <span className={styles.pageInfo}>{page} / {totalPages}</span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className={`${styles.button} ${page === totalPages ? styles.disabled : ''}`}
      >
        Suivant
      </button>
    </div>
  );
}