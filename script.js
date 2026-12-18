//بخش کلید

  document.getElementById("orderForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const phone = "9647881104570";
    const name = document.getElementById("waName").value.trim();
    const customerPhone = document.getElementById("waPhone").value.trim();
    const address = document.getElementById("waAddress").value.trim();

    const topBarClone = document.getElementById("top-bar").cloneNode(true);
    topBarClone.querySelectorAll("button, dialog, script").forEach(el => el.remove());

    // اگر غذاها داخل تگ‌هایی مثل div, p, li, span هستند، متن هرکدام را جدا می‌گیرد
    const items = Array.from(topBarClone.querySelectorAll("div, p, li, span, a, h1, h2, h3, h4, h5, h6"))
      .filter(el => el.children.length === 0) // فقط تگ‌های انتهایی که خودشان متن دارند
      .map(el => el.textContent.trim())
      .filter(txt => txt.length > 0);

    const foodsText = items.length > 0
      ? items.map(item => `- ${item}`).join("\n")
      : topBarClone.textContent.trim();

    const text =
`سفارش جدید دارید:

غذاها:
${foodsText || "ثبت نشده"}

نام: ${name}
شماره تماس: ${customerPhone}
آدرس: ${address}`;

    const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    document.getElementById("orderDialog").close();
    window.open(waLink, "_blank", "noopener,noreferrer");
  });

  //بخش سبد خرید
const topBar = document.getElementById('top-bar');

let foods = {
  food1: 5000,
  food2: 9000,
  food3: 7000,
  food4: 4000,
  food5: 4000,
  food6: 4000,
  food7: 4000,
  food8: 4000,
  food9: 4000,
  food10: 4000,
  food11: 4000,
  food12: 4000,
  food13: 4000,
  food14: 4000,
  food15: 4000,
  food16: 4000,
};

let total = 0;

document.querySelectorAll(".add").forEach(function (button, index) {
  let count = 0;
  // شناسه یکتا برای هر دکمه/کارت (ترجیحاً data-id، و اگر نبود ایندکس دکمه)
  const itemKey = button.dataset.id || `btn-${index}`;

  button.addEventListener("click", function () {
    const id = button.dataset.id;
    const foodName = button.dataset.food || "";
    const foodImg = button.dataset.img || "";

    // ۱. جمع کل
    if (id && foods[id] !== undefined) {
      total = total + foods[id];
      const totalEl = document.getElementById("total");
      if (totalEl) totalEl.textContent = total;
    }

    // ۲. شمارنده کنار دکمه
    count = count + 1;
    const countBox = button.nextElementSibling;
    if (countBox) countBox.textContent = count;

    // ۳. اضافه کردن آیتم مستقل در نوار بالا برای هر کارت (بدون تکرار همان کارت)
    if (!topBar) return;

    let box = topBar.querySelector(`[data-top-key="${CSS.escape(itemKey)}"]`);

    if (!box) {
      box = document.createElement('div');
      box.className = 'top-food-item';
      box.dataset.topKey = itemKey;

      if (foodImg) {
        const img = document.createElement('img');
        img.src = foodImg;
        img.alt = foodName;
        box.appendChild(img);
      }

      const text = document.createElement('span');
      text.textContent = foodName;

      const badge = document.createElement('span');
      badge.className = 'top-badge';
      badge.textContent = '1';

      box.appendChild(text);
      box.appendChild(badge);
      topBar.appendChild(box);
    } else {
      const badge = box.querySelector('.top-badge');
      if (badge) {
        badge.textContent = Number(badge.textContent) + 1;
      }
    }
  });
});
document.querySelectorAll(".add").forEach(function (button) {
  // پیدا کردن دکمه سطل زباله کنار دکمه + و شمارنده
  const countBox = button.nextElementSibling;
  const deleteBtn = countBox ? countBox.nextElementSibling : null;

  if (!deleteBtn) return;

  deleteBtn.addEventListener("click", function () {
    const currentCount = countBox ? Number(countBox.textContent) : 0;
    if (currentCount <= 0) return;

    const id = button.dataset.id;
    const itemKey = button.dataset.id || "";
    const nextCount = currentCount - 1;

    // ۱. کم کردن شمارنده در کارت پایین
    if (countBox) {
      countBox.textContent = nextCount;
    }

    // ۲. کم کردن قیمت از جمع کل
    if (id && foods[id] !== undefined) {
      total = Math.max(0, total - foods[id]);
      const totalEl = document.getElementById("total");
      if (totalEl) totalEl.textContent = total;
    }

    // ۳. کم کردن عدد در نوار بالا یا حذف آیتم وقتی به صفر رسید
    if (!topBar) return;

    const box = itemKey
      ? topBar.querySelector(`[data-top-key="${CSS.escape(itemKey)}"]`)
      : null;

    if (box) {
      const badge = box.querySelector(".top-badge");
      if (nextCount > 0) {
        if (badge) badge.textContent = nextCount;
      } else {
        box.remove();
      }
    }
  });
});