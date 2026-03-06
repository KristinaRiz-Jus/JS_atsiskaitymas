const carForm = document.getElementById("car-form");
const carNameInput = document.getElementById("car-name");
const carBrandInput = document.getElementById("car-brand");
const carYearInput = document.getElementById("car-year");
const carPriceInput = document.getElementById("car-price");
const carList = document.getElementById("car-list");

let cars = JSON.parse(localStorage.getItem("cars")) || [];

function saveCars() {
  localStorage.setItem("cars", JSON.stringify(cars));
}

function createTextElement(tagName, text) {
  const element = document.createElement(tagName);
  element.textContent = text;
  return element;
}

function renderCars() {
  carList.replaceChildren();

  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];

    const carContainer = document.createElement("div");
    const title = createTextElement("h3", car.name);
    const brand = createTextElement("p", `Markė: ${car.brand}`);
    const year = createTextElement("p", `Metai: ${car.year}`);
    const price = createTextElement("p", `Kaina: ${car.price}`);
    const status = createTextElement(
      "p",
      `Būsena: ${car.isSold ? "Parduotas" : "Neparduotas"}`
    );

    if (car.isSold) {
      title.style.textDecoration = "line-through";
      brand.style.textDecoration = "line-through";
      year.style.textDecoration = "line-through";
      price.style.textDecoration = "line-through";
      status.style.textDecoration = "line-through";
      carContainer.style.backgroundColor = "lightgreen";
    }

    const sellButton = document.createElement("button");
    sellButton.textContent = car.isSold
      ? "Atžymėti kaip neparduotą"
      : "Pažymėti kaip parduotą";
    sellButton.dataset.id = car.id;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Ištrinti";
    deleteButton.dataset.id = car.id;

    sellButton.addEventListener("click", function () {
      toggleSoldStatus(car.id);
    });

    deleteButton.addEventListener("click", function () {
      deleteCar(car.id);
    });

    carContainer.append(
      title,
      brand,
      year,
      price,
      status,
      sellButton,
      deleteButton,
      document.createElement("hr")
    );

    carList.append(carContainer);
  }
}

function addCar(event) {
  event.preventDefault();

  const newCar = {
    id: Date.now(),
    name: carNameInput.value.trim(),
    brand: carBrandInput.value.trim(),
    year: carYearInput.value.trim(),
    price: carPriceInput.value.trim(),
    isSold: false,
  };

  cars.push(newCar);
  saveCars();
  renderCars();
  carForm.reset();
}

function deleteCar(carId) {
  cars = cars.filter(function (car) {
    return car.id !== carId;
  });

  saveCars();
  renderCars();
}

function toggleSoldStatus(carId) {
  cars = cars.map(function (car) {
    if (car.id === carId) {
      return {
        ...car,
        isSold: !car.isSold,
      };
    }

    return car;
  });

  saveCars();
  renderCars();
}

carForm.addEventListener("submit", addCar);

renderCars();