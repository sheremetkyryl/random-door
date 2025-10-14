const doorList = document.querySelector("[data-list]")
const resetBtn = document.querySelector(".reset")
const resultField = document.querySelector(".door__result")
const doors = document.querySelectorAll("[data-door]")

let canChoose = true


const openDoor = () => {
    return new Promise((resolve) => {
        const points = Math.floor(Math.random() * 3)
        const delay = Math.floor(Math.random() * 2000) + 1000
        setTimeout(() => {
            resolve(points)
        }, delay)
    })
}

const handleClick = (e) => {
  const target = e.target;
  if (target.tagName !== "BUTTON") return;
  if (isClicked) return;

  isClicked = true;
  doors.forEach((door) => (door.disabled = true));
  resetBtn.disabled = false;

  openDoor().then((data) => (resultField.textContent = `Балів: ${data}`));
};

const handleReset = (event) => {
    isClicked = false;
    resetBtn.disabled = true;
    doors.forEach((door) => (door.disabled = false));
    resultField.textContent = "";
}
doorList.addEventListener("click", handleDoor)
resetBtn.addEventListener("click", handleReset)