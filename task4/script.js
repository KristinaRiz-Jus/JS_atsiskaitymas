const carForm = document.getElementById("car-form");
const carNameInput = document.getElementById("car-name");
const carBrandInput = document.getElementById("car-brand");
const carYearInput = document.getElementById("car-year");
const carPriceInput = document.getElementById("car-price");
const carList = document.getElementById("car-list");

let cars = JSON.parse(localStorage.getItem("cars")) || [];

function saveCarsToLocalStorage() {
  localStorage.setItem("cars", JSON.stringify(cars));
}

function createElementWithText(tagName, text, className = "") {
  const element = document.createElement(tagName);
  element.textContent = text;

  if (className) {
    element.classList.add(className);
  }

  return element;
}

function createInfoParagraph(label, value) {
  return createElementWithText("p", `${label}: ${value}`);
}

function createButton(text, className, carId) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.classList.add(className);
  button.dataset.id = String(carId);

  return button;
}

function createCarInfo(car) {
  const carInfo = document.createElement("div");
  carInfo.classList.add("car-info");

  const carTitle = createElementWithText("h3", car.name);
  const brandText = createInfoParagraph("Markė", car.brand);
  const yearText = createInfoParagraph("Metai", car.year);
  const priceText = createInfoParagraph("Kaina", `€${car.price}`);
  const statusText = createInfoParagraph(
    "Būsena",
    car.isSold ? "Parduotas" : "Neparduotas"
  );

  carInfo.append(carTitle, brandText, yearText, priceText, statusText);

  return carInfo;
}

function createCarActions(car) {
  const carActions = document.createElement("div");
  carActions.classList.add("car-actions");

  const sellButton = createButton(
    car.isSold ? "Atžymėti" : "Pažymėti kaip parduotą",
    "sell-button",
    car.id
  );

  const deleteButton = createButton("Ištrinti", "delete-button", car.id);

  carActions.append(sellButton, deleteButton);

  return carActions;
}

function createCarCard(car) {
  const carCard = document.createElement("div");
  carCard.classList.add("car-card");

  if (car.isSold) {
    carCard.classList.add("sold");
  }

  const carInfo = createCarInfo(car);
  const carActions = createCarActions(car);

  carCard.append(carInfo, carActions);

  return carCard;
}

function renderCars() {
  carList.replaceChildren();

  cars.forEach((car) => {
    const carCard = createCarCard(car);
    carList.append(carCard);
  });
}

function addCar(event) {
  event.preventDefault();

  const newCar = {
    id: Date.now(),
    name: carNameInput.value.trim(),
    brand: carBrandInput.value.trim(),
    year: Number(carYearInput.value),
    price: Number(carPriceInput.value),
    isSold: false,
  };

  cars.push(newCar);
  saveCarsToLocalStorage();
  renderCars();
  carForm.reset();
}

function deleteCar(carId) {
  cars = cars.filter((car) => car.id !== carId);
  saveCarsToLocalStorage();
  renderCars();
}

function toggleSoldStatus(carId) {
  cars = cars.map((car) => {
    if (car.id === carId) {
      return {
        ...car,
        isSold: !car.isSold,
      };
    }

    return car;
  });

  saveCarsToLocalStorage();
  renderCars();
}

function handleCarListClick(event) {
  const clickedElement = event.target;

  if (!(clickedElement instanceof HTMLButtonElement)) {
    return;
  }

  const carId = Number(clickedElement.dataset.id);

  if (clickedElement.classList.contains("delete-button")) {
    deleteCar(carId);
  }

  if (clickedElement.classList.contains("sell-button")) {
    toggleSoldStatus(carId);
  }
}

carForm.addEventListener("submit", addCar);
carList.addEventListener("click", handleCarListClick);

renderCars();