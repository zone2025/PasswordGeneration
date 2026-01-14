const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>/?|~";

const includeUppercase = document.getElementById("includeUppercase");
const includeLowercase = document.getElementById("includeLowercase");
const includeNumbers = document.getElementById("includeNumbers");
const includeSymbols = document.getElementById("includeSymbols");
const allowRepeats = document.getElementById("allowRepeats");

const lengthRange = document.getElementById("lengthRange");
const lengthNumber = document.getElementById("lengthNumber");

const generateBtn = document.getElementById("generateBtn");
const resultsList = document.getElementById("resultsList");
const errorMessage = document.getElementById("errorMessage");

const COUNT = 10;

function syncLength(value) {
  lengthRange.value = value;
  lengthNumber.value = value;
}

lengthRange.addEventListener("input", () => syncLength(lengthRange.value));
lengthNumber.addEventListener("input", () => syncLength(lengthNumber.value));

function getCharset() {
  let charset = "";
  if (includeUppercase.checked) charset += UPPERCASE;
  if (includeLowercase.checked) charset += LOWERCASE;
  if (includeNumbers.checked) charset += NUMBERS;
  if (includeSymbols.checked) charset += SYMBOLS;
  return charset;
}

function randomInt(max) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function generatePassword() {
  const length = parseInt(lengthRange.value);
  const charset = getCharset();

  if (!charset) throw new Error("请至少选择一种字符类型");
  if (!allowRepeats.checked && length > charset.length)
    throw new Error("不允许重复时，密码长度不能超过可用字符数量");

  let chars = charset.split("");
  const pwd = [];

  for (let i = 0; i < length; i++) {
    const idx = randomInt(chars.length);
    pwd.push(chars[idx]);
    if (!allowRepeats.checked) chars.splice(idx, 1);
  }

  return pwd.join("");
}

function generateAll() {
  errorMessage.textContent = "";
  resultsList.innerHTML = "";

  try {
    const list = [];
    for (let i = 0; i < COUNT; i++) list.push(generatePassword());

    list.forEach((pwd) => {
      const li = document.createElement("li");
      li.textContent = pwd;

      li.addEventListener("click", () => {
        navigator.clipboard.writeText(pwd);
        li.classList.add("copied");
        li.textContent = "已复制：" + pwd;
        setTimeout(() => {
          li.classList.remove("copied");
          li.textContent = pwd;
        }, 1500);
      });

      resultsList.appendChild(li);
    });
  } catch (err) {
    errorMessage.textContent = err.message;
  }
}

generateBtn.addEventListener("click", generateAll);

// 初始化
generateAll();
