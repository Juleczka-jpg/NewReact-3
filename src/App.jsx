import './App.css'

function DateTimeApp() {

    const currentDate = new Date();
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    const day = new Date().getDate();

    const hours = new Date().getHours();
    const minutes = new Date().getMinutes();
    const seconds = new Date().getSeconds();

    const daysOfWeek = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
    const dayOfWeekName = daysOfWeek[currentDate.getDay()];

  return (
    <>
        <div className="time-display">
                {hours}:{minutes}:{seconds}
        </div>
        <div className="date-display">
                {dayOfWeekName}, {day}.{month}.{year}
        </div>
    </>
  )
}

export default DateTimeApp
