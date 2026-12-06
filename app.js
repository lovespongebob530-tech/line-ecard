// 請將下方的 YOUR_LIFF_ID 替換為你在 LINE Developers 取得的 LIFF ID
const CONFIG = {
  LIFF_ID: "2013017228-cbrigfcO",
  CARD: {
    name: "李勁亞",
    title: "學生",
    phoneDisplay: "0965-262-277",
    phoneTel: "0965262277",
  },
};

const statusEl = document.getElementById("liff-status");
const toastEl = document.getElementById("toast");
const shareBtn = document.getElementById("btn-share");
const copyBtn = document.getElementById("btn-copy");
const vcardBtn = document.getElementById("btn-vcard");

let liffReady = false;
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function getCardUrl() {
  if (CONFIG.LIFF_ID && CONFIG.LIFF_ID !== "YOUR_LIFF_ID") {
    return `https://liff.line.me/${CONFIG.LIFF_ID}`;
  }
  return window.location.href;
}

function buildFlexMessage() {
  const { name, title, phoneDisplay, phoneTel } = CONFIG.CARD;
  const cardUrl = getCardUrl();

  return {
    type: "flex",
    altText: `${name}（${title}）的電子名片`,
    contents: {
      type: "bubble",
      size: "mega",
      header: {
        type: "box",
        layout: "vertical",
        backgroundColor: "#06C755",
        paddingAll: "18px",
        contents: [
          {
            type: "text",
            text: "LINE 電子名片",
            color: "#FFFFFF",
            size: "xs",
            weight: "bold",
          },
          {
            type: "text",
            text: name,
            color: "#FFFFFF",
            size: "xxl",
            weight: "bold",
            margin: "sm",
          },
          {
            type: "text",
            text: title,
            color: "#E6FFF0",
            size: "sm",
            margin: "xs",
          },
        ],
      },
      body: {
        type: "box",
        layout: "vertical",
        spacing: "md",
        paddingAll: "18px",
        contents: [
          {
            type: "box",
            layout: "horizontal",
            contents: [
              {
                type: "text",
                text: "聯絡電話",
                color: "#64748B",
                size: "sm",
                flex: 2,
              },
              {
                type: "text",
                text: phoneDisplay,
                color: "#0F172A",
                size: "sm",
                weight: "bold",
                align: "end",
                flex: 3,
              },
            ],
          },
        ],
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        paddingAll: "14px",
        contents: [
          {
            type: "button",
            style: "primary",
            color: "#06C755",
            action: {
              type: "uri",
              label: "撥打電話",
              uri: `tel:${phoneTel}`,
            },
          },
          {
            type: "button",
            style: "secondary",
            action: {
              type: "uri",
              label: "開啟電子名片",
              uri: cardUrl,
            },
          },
        ],
      },
    },
  };
}

async function initLiff() {
  if (typeof liff === "undefined") {
    statusEl.textContent = "無法載入 LINE LIFF SDK。";
    return;
  }

  if (!CONFIG.LIFF_ID || CONFIG.LIFF_ID === "YOUR_LIFF_ID") {
    statusEl.textContent = "尚未設定 LIFF_ID（請於 app.js 填入）。";
    return;
  }

  try {
    await liff.init({ liffId: CONFIG.LIFF_ID });
    liffReady = true;
    statusEl.textContent = liff.isInClient()
      ? "已連線至 LINE，可直接分享名片。"
      : "目前於一般瀏覽器開啟，分享將導向 LINE 登入。";
  } catch (error) {
    console.error("LIFF init error:", error);
    statusEl.textContent = "LIFF 初始化失敗，請確認 LIFF ID 與網址設定。";
  }
}

async function handleShare() {
  if (!liffReady) {
    showToast("請先在 app.js 設定正確的 LIFF_ID");
    return;
  }

  if (!liff.isLoggedIn()) {
    liff.login();
    return;
  }

  if (!liff.isApiAvailable("shareTargetPicker")) {
    showToast("請在 LINE App 內開啟，並確認已開啟 Share target picker");
    return;
  }

  try {
    const result = await liff.shareTargetPicker([buildFlexMessage()]);
    if (result) {
      showToast("已成功分享電子名片！");
    }
  } catch (error) {
    console.error("shareTargetPicker error:", error);
    showToast("分享失敗，請確認 LINE Developers 設定");
  }
}

async function handleCopyPhone() {
  try {
    await navigator.clipboard.writeText(CONFIG.CARD.phoneDisplay);
    showToast("已複製電話號碼");
  } catch {
    showToast(`聯絡電話：${CONFIG.CARD.phoneDisplay}`);
  }
}

function handleDownloadVCard() {
  const { name, title, phoneTel } = CONFIG.CARD;
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${name}`,
    `N:${name};;;;`,
    `TITLE:${title}`,
    `TEL;TYPE=CELL:${phoneTel}`,
    "END:VCARD",
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}-名片.vcf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("已下載聯絡人檔案 (.vcf)");
}

shareBtn.addEventListener("click", handleShare);
copyBtn.addEventListener("click", handleCopyPhone);
vcardBtn.addEventListener("click", handleDownloadVCard);

initLiff();
