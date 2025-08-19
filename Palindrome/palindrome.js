const Input = document.querySelector(".InputText");
const Button = document.querySelector(".Btn");
const Result = document.querySelector(".result");

Button.addEventListener("click", () => {
  const value = Input.value.toLowerCase().replace(/\s+/g, "");
  CheckPalindrome(value);
});

Input.addEventListener("input", () => {
  if (Input.value === "") {
    Result.innerHTML = "";
  }
});

function CheckPalindrome(value) {
  const palindrome = value.split("").reverse().join("");
  const InputValue = Input.value.toLowerCase().replace(/\s+/g, "");

  if (palindrome === InputValue) {
    Result.innerHTML = `<span class="black">Yes<span class="purple">'${Input.value} '</span> is Palindrome! </span> `;
  } else {
    Result.innerHTML = `<span class="black">No <span class="purple">'${Input.value} '</span> is not Palindrome! </span>`;
  }
}
