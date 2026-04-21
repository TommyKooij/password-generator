function generateRandomPassword() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*(){}[]<>?/";

  let chars = letters;
  let randomPassword = "";
  let amountOfCharacters = document.getElementById("amountOfCharacters");
  let characterAmount = Number(amountOfCharacters.value);
  let numberCheckbox = document.getElementById("numbers");
  let symbolCheckbox = document.getElementById("symbols");

  if (numberCheckbox.checked === true) {
    chars += numbers;
  }
  if (symbolCheckbox.checked === true) {
    chars += symbols;
  }

  if (characterAmount < 6 || characterAmount > 18) {
    alert(
      "Submitted number is invalid! Number needs to be between 6 and 18 characters."
    );
  } else {
    for (let i = 0; i < characterAmount; i++) {
      randomPassword += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("searchbar").value = randomPassword;
  }
}

function copyPassword() {
  let copyText = document.getElementById("searchbar");

  copyText.select();
  copyText.setSelectionRange(0, 99999);

  navigator.clipboard.writeText(copyText.value);

  //alert("Copied the text: " + copyText.value);
}
