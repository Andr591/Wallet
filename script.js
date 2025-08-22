const registerScreen = document.getElementById("register");
const loginScreen = document.getElementById("login");
const dashboardScreen = document.getElementById("dashboard");

// Avatar
const avatarInput = document.getElementById("avatarInput");
const avatarImage = document.getElementById("avatarImage");
const avatarText = document.getElementById("avatarText");
const avatarLabel = document.getElementById("avatarLabel");

avatarLabel.addEventListener("click", () => avatarInput.click());

avatarInput.addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const imageSrc = e.target.result;

      // Показати в аватарі реєстрації
      avatarImage.src = imageSrc;
      avatarImage.style.display = "block";
      avatarText.style.display = "none";

      // Зберегти в localStorage
      localStorage.setItem("userAvatar", imageSrc);

      // Показати в меню
      document.getElementById("menuAvatar").src = imageSrc;
    };
    reader.readAsDataURL(file);
  }
});

function showRegister() {
  loginScreen.classList.remove("active");
  registerScreen.classList.add("active");
}

function register() {
  const username = document.getElementById("regUsername").value;
  const account = document.getElementById("regAccount").value;
  const phone =
    document.getElementById("countryCode").value +
    document.getElementById("regPhone").value;
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  const avatarSrc = localStorage.getItem("userAvatar"); // Отримуємо аватар з localStorage
  if (!account || !password || password !== confirm) {
    alert("Check input fields!");
    return;
  }

  const user = { 
    username: username, 
    phone: phone, 
    account: account, 
    password: password, 
    avatar: avatarSrc // Зберігаємо аватар в об'єкті 
  }; 
 
  // 2. Конвертуємо об'єкт у JSON рядок і зберігаємо в localStorage 
  localStorage.setItem('currentUser', JSON.stringify(user));

  registerScreen.classList.remove("active");
  loginScreen.classList.add("active");
}
function login() {
  const account = document.getElementById("loginAccount").value;
  const password = document.getElementById("loginPassword").value;

  // Отримуємо зареєстрованого користувача з localStorage
  const storedUser = localStorage.getItem('currentUser');

  if (!storedUser) {
      alert("Користувача не знайдено. Будь ласка, зареєструйтеся.");
      return;
  }

  const user = JSON.parse(storedUser);

  // Перевіряємо дані
  if (account === user.account && password === user.password) {
      // Дані вірні, створюємо об'єкт активного користувача
      const activeUser = {
          username: user.username,
          account: user.account,
          avatar: user.avatar
      };

      // Зберігаємо його в новому localStorage ключі
      localStorage.setItem('activeUser', JSON.stringify(activeUser));

      // Оновлюємо інтерфейс
      document.getElementById("dashUsername").innerText = user.username;
      const menuAvatar = document.getElementById("menuAvatar");
      if (user.avatar) {
          menuAvatar.src = user.avatar;
          menuAvatar.style.display = 'block';
      } else {
          menuAvatar.src = ''; // Очищаємо, якщо аватара немає
          menuAvatar.style.display = 'none';
      }

      alert("Вхід успішний!");
      loginScreen.classList.remove("active");
      dashboardScreen.classList.add("active");
  } else {
      alert("Невірний логін або пароль.");
  }
}

// Start with Register screen
registerScreen.classList.add("active");

function validatePhone(input) {
  input.value = input.value.replace(/\D/g, ""); // Залишає лише цифри
}

const addTransactionBtn = document.getElementById("addTransactionBtn");
const transactionForm = document.getElementById("transactionForm");
const categoryContainer = document.getElementById("categoryContainer");
const incomeLabel = document.getElementById("incomeLabel");
const expenseLabel = document.getElementById("expenseLabel");
const typeToggle = document.getElementById("typeToggle");

// Показати форму
addTransactionBtn.addEventListener("click", () => {
  transactionForm.classList.remove("hidden");
});

// Приховати форму
function cancelTransaction() {
  transactionForm.classList.add("hidden");
  typeToggle.checked = false;
  toggleType(); // скидає стан
}

// Перемикання типу транзакції
function toggleType() {
  if (typeToggle.checked) {
    // Expense
    incomeLabel.classList.remove("active");
    expenseLabel.classList.add("active");
    categoryContainer.classList.remove("hidden");
  } else {
    // Income
    incomeLabel.classList.add("active");
    expenseLabel.classList.remove("active");
    categoryContainer.classList.add("hidden");
  }
}

const burgerBtn = document.getElementById("burgerBtn");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");

burgerBtn.addEventListener("click", () => {
  sideMenu.classList.remove("hidden");
  burgerBtn.style.display = "none"; // Сховати бургер після натискання
});

closeMenu.addEventListener("click", () => {
  sideMenu.classList.add("hidden");
  burgerBtn.style.display = "block"; // Показати бургер після закриття меню
});

function logout() {
  localStorage.clear();

  // Сховати всі секції
  document.querySelectorAll(".container").forEach((container) => {
    container.classList.remove("active");
    container.style.display = "none";
  });

  // Показати лише реєстрацію
  document.getElementById("register").classList.add("active");
  document.getElementById("register").style.display = "flex";

  // Сховати бургер-меню
  document.getElementById("sideMenu").classList.add("hidden");
  document.getElementById("burgerBtn").style.display = "block";

  // Очистити аватар
  avatarImage.src = "";
  avatarImage.style.display = "none";
  avatarText.style.display = "block";
  document.getElementById("menuAvatar").src = "default-avatar.png";
}

// Показати Exchange Rate
document.querySelectorAll(".menu-list li").forEach((li) => {
  if (li.textContent.includes("Exchange rate")) {
    li.addEventListener("click", () => {
      dashboardScreen.style.display = "none";
      document.getElementById("exchangeRateScreen").style.display = "flex";
      sideMenu.classList.add("hidden");
      burgerBtn.style.display = "block";
    });
  }
  // Повернутись до Dashboard
  function showDashboard() {
    document.getElementById("exchangeRateScreen").style.display = "none";
    dashboardScreen.style.display = "flex";
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const savedAvatar = localStorage.getItem("userAvatar");
  if (savedAvatar) {
    avatarImage.src = savedAvatar;
    avatarImage.style.display = "block";
    avatarText.style.display = "none";

    document.getElementById("menuAvatar").src = savedAvatar;
  }
});

document.querySelectorAll(".menu-list li").forEach((li) => {
  if (li.textContent.includes("Exchange rate")) {
    li.addEventListener("click", () => {
      document
        .querySelectorAll(".container")
        .forEach((container) => (container.style.display = "none"));
      document.getElementById("exchangeRateScreen").style.display = "flex";
      sideMenu.classList.add("hidden");
      burgerBtn.style.display = "block";
    });
  }
});

function showDashboard() {
  document.getElementById("exchangeRateScreen").style.display = "none";
  dashboardScreen.style.display = "flex";
}

document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#currency-table tbody");
  const refreshBtn = document.getElementById("refresh-btn");
  const lastUpdatedTimeSpan = document.getElementById("last-updated-time");

  // URL API ПриватБанку
  const apiUrl =
    "https://api.privatbank.ua/p24api/pubinfo?json&exchange&coursid=5";
  // Проксі для обходу CORS-політики
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(
    apiUrl
  )}`;

  /**
   * Функція для отримання та відображення курсу валют.
   */
  async function fetchCurrencyData() {
    try {
      // Очищаємо таблицю перед завантаженням нових даних
      tableBody.innerHTML = "";

      const response = await fetch(proxyUrl);
      const data = await response.json();
      const currencyData = JSON.parse(data.contents); // Парсимо JSON з проксі-відповіді

      // Фільтруємо дані, залишаючи лише USD та EUR
      const filteredData = currencyData.filter(
        (item) => item.ccy === "USD" || item.ccy === "EUR"
      );

      // Заповнюємо таблицю
      filteredData.forEach((currency, index) => {
        const row = document.createElement("tr");
        row.classList.add("animated-row");
        // Використовуємо затримку для анімованого ефекту
        row.style.animationDelay = `${index * 0.2}s`;

        const buy = parseFloat(currency.buy).toFixed(2);
        const sale = parseFloat(currency.sale).toFixed(2);

        row.innerHTML = `
                  <td>${currency.ccy}</td>
                  <td>${buy}</td>
                  <td>${sale}</td>
              `;
        tableBody.appendChild(row);
      });

      // Оновлюємо час останнього оновлення
      const now = new Date();
      lastUpdatedTimeSpan.textContent = now.toLocaleTimeString("uk-UA", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      console.error("Помилка при отриманні даних:", error);
      tableBody.innerHTML =
        '<tr><td colspan="3">Не вдалося завантажити дані. Спробуйте пізніше.</td></tr>';
    }
  }

  // Викликаємо функцію при завантаженні сторінки
  fetchCurrencyData();

  // Оновлення курсу при кліку на кнопку
  refreshBtn.addEventListener("click", fetchCurrencyData);

  // Автоматичне оновлення кожні 30 хвилин (30 * 60 * 1000 мілісекунд)
  setInterval(fetchCurrencyData, 30 * 60 * 1000);
});
