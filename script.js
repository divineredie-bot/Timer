const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const months = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь",
];

const timer = (year, month, day, hours, minutes) => {
  const monthIndex = months.indexOf(month.toLowerCase());

  if (monthIndex === -1) {
    console.error("Некорректное название месяца:", month);
    return;
  }

  let targetDate = new Date(year, monthIndex, day, hours, minutes);

  while (targetDate <= new Date()) {
    targetDate = new Date(
      targetDate.getFullYear() + 1,
      monthIndex,
      day,
      hours,
      minutes
    );
  }

  const updateTimer = () => {
    const timeLeft = targetDate - new Date();

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hoursLeft = Math.floor(
      (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const secondsLeft = Math.floor((timeLeft % (1000 * 60)) / 1000);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hoursLeft).padStart(2, "0");
    minutesElement.textContent = String(minutesLeft).padStart(2, "0");
    secondsElement.textContent = String(secondsLeft).padStart(2, "0");
  };

  updateTimer();
  setInterval(updateTimer, 1000);
};

timer(new Date().getFullYear(), "июнь", 1, 0, 0);
