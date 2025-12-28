 import styles from "./Calendar.module.css";

interface CalendarProps {
  date: Date;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Calendar = ({ date }: CalendarProps) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = date.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const cells: (number | null)[] = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>{monthLabel}</div>

      <div className={styles.grid}>
        {DAYS.map((day) => (
          <div key={day} className={styles.dayName}>
            {day}
          </div>
        ))}

        {cells.map((cell, index) => (
          <div
            key={index}
            className={`${styles.cell} ${
              cell === selectedDay ? styles.selected : ""
            }`}
          >
            {cell}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;