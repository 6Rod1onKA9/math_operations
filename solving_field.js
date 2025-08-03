function numberPowerCalculation() {
  let a = Number(prompt("Enter the the number, that is going to be base:"));
  let b = Number(
    prompt(
      "Enter the the number, that is going to quantity of times, that the base is going to be multiplied:"
    )
  );

  let result = 1;

  for (let i = 0; i < b; i++) {
    result = result * a;
  }

  console.log("The result of " + a + " in the power of " + b + " =" + result);
}

numberPowerCalculation();
