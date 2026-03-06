function isPrimeNumber(number) {
  if (number < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}

function printPrimeNumbersInRange(startNumber, endNumber) {
  let primeCount = 0;

  for (
    let currentNumber = startNumber;
    currentNumber <= endNumber;
    currentNumber++
  ) {
    if (isPrimeNumber(currentNumber)) {
      console.log(currentNumber);
      primeCount++;
    }
  }

  console.log("Total prime numbers:", primeCount);
}

printPrimeNumbersInRange(10, 50);