import styles from './StudentCard.module.css'

function StudentCard({ student, isSelected, onClick }) {
  return (
    <button
      type="button"
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      aria-pressed={isSelected}
      aria-label={`View report card for ${student.name}`}
      onClick={onClick}
    >
      <span>{student.name}</span>
    </button>
  )
}

export default StudentCard
