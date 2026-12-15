
const WINDOW_FEATURES = "width=300,height=300,left=50,top=50";
function runWithCallback() {
  const popup = window.open("", "asyncWindow", WINDOW_FEATURES);

  if (!popup) {
    console.warn("Браузер заблокував нове вікно. Дозвольте pop-up для сторінки.");
    return;
  }

  setTimeout(() => {
    if (popup.closed) return;
    popup.resizeTo(500, 500);

    setTimeout(() => {
      if (popup.closed) return;
      popup.moveTo(200, 200);

      setTimeout(() => {
        if (!popup.closed) {
          popup.close();
        }
      }, 2000);
    }, 2000);
  }, 2000);
}
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function runWithPromise() {
  const popup = window.open("", "asyncWindow", WINDOW_FEATURES);

  if (!popup) {
    console.warn("Браузер заблокував нове вікно. Дозвольте pop-up для сторінки.");
    return;
  }

  wait(2000)
    .then(() => {
      if (popup.closed) return;
      popup.resizeTo(500, 500);
      return wait(2000);
    })
    .then(() => {
      if (!popup || popup.closed) return;
      popup.moveTo(200, 200);
      return wait(2000);
    })
    .then(() => {
      if (popup && !popup.closed) {
        popup.close();
      }
    })
    .catch((error) => {
      console.error("Помилка під час роботи з вікном:", error);
    });
}

async function runWithAsyncAwait() {
  const popup = window.open("", "asyncWindow", WINDOW_FEATURES);

  if (!popup) {
    console.warn("Браузер заблокував нове вікно. Дозвольте pop-up для сторінки.");
    return;
  }

  try {
    await wait(2000);
    if (popup.closed) return;
    popup.resizeTo(500, 500);

    await wait(2000);
    if (popup.closed) return;
    popup.moveTo(200, 200);

    await wait(2000);
    if (!popup.closed) {
      popup.close();
    }
  } catch (error) {
    console.error("Помилка під час роботи з вікном:", error);
  }
}

// Залишайте розкоментованим лише один варіант для запуску:
// runWithCallback();
// runWithPromise();
runWithAsyncAwait();
