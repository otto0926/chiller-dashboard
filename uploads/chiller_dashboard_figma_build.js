// Figma Plugin API 建置腳本
// 用途：建立冰機 AI 節能監控 Dashboard 原型畫面。
// 使用方式：在 Figma MCP use_figma 工具中，對 fileKey ZKWSr2d5vDzETxP63b9DGw 執行本檔內容。
// 注意：本腳本假設在 Figma design file 中執行，且已可使用 Inter 字體。

await figma.loadFontAsync({ family: "Inter", style: "Regular" });
await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
await figma.loadFontAsync({ family: "Inter", style: "Bold" });

const page = figma.currentPage;
page.name = "冰機 AI 節能 Dashboard 原型";
for (const child of [...page.children]) child.remove();

// 這裡定義色票，讓整個原型維持蒂芬尼藍 + 大地系。
const C = {
  bg: { r: 0.956, g: 0.941, b: 0.902 },
  panel: { r: 0.992, g: 0.972, b: 0.929 },
  panel2: { r: 0.925, g: 0.882, b: 0.800 },
  coffee: { r: 0.230, g: 0.160, b: 0.115 },
  earth: { r: 0.545, g: 0.388, b: 0.267 },
  tiffany: { r: 0.039, g: 0.729, b: 0.710 },
  tiffanyDark: { r: 0.000, g: 0.520, b: 0.500 },
  blue: { r: 0.275, g: 0.565, b: 0.720 },
  green: { r: 0.357, g: 0.678, b: 0.541 },
  red: { r: 0.788, g: 0.263, b: 0.165 },
  amber: { r: 0.910, g: 0.655, b: 0.220 },
  gray: { r: 0.600, g: 0.600, b: 0.600 },
  white: { r: 1, g: 1, b: 1 },
};

function solid(color, opacity = 1) {
  return [{ type: "SOLID", color, opacity }];
}

function frame(name, x, y, w, h, fill = C.bg) {
  const f = figma.createFrame();
  f.name = name;
  f.x = x;
  f.y = y;
  f.resize(w, h);
  f.fills = solid(fill);
  page.appendChild(f);
  return f;
}

function rect(parent, name, x, y, w, h, fill, radius = 8, stroke = null) {
  const r = figma.createRectangle();
  r.name = name;
  r.x = x;
  r.y = y;
  r.resize(w, h);
  r.fills = solid(fill);
  r.cornerRadius = radius;
  if (stroke) {
    r.strokes = solid(stroke, 0.45);
    r.strokeWeight = 1;
  }
  parent.appendChild(r);
  return r;
}

function label(parent, name, value, x, y, w, h, size = 14, color = C.coffee, style = "Regular", align = "LEFT") {
  const t = figma.createText();
  t.name = name;
  t.fontName = { family: "Inter", style };
  t.characters = value;
  t.fontSize = size;
  t.fills = solid(color);
  t.x = x;
  t.y = y;
  t.resize(w, h);
  t.textAlignHorizontal = align;
  t.textAlignVertical = "CENTER";
  t.lineHeight = { unit: "PIXELS", value: Math.round(size * 1.28) };
  parent.appendChild(t);
  return t;
}

function metric(parent, title, value, x, y, w = 160) {
  label(parent, `指標-${title}`, title, x, y, w, 18, 11, C.earth);
  label(parent, `數值-${title}`, value, x, y + 18, w, 30, 20, C.coffee, "Bold");
}

function led(parent, name, x, y, color) {
  const e = figma.createEllipse();
  e.name = `LED-${name}`;
  e.x = x;
  e.y = y;
  e.resize(14, 14);
  e.fills = solid(color);
  e.effects = [{
    type: "DROP_SHADOW",
    color: { r: color.r, g: color.g, b: color.b, a: 0.55 },
    offset: { x: 0, y: 0 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: "NORMAL",
  }];
  parent.appendChild(e);
  return e;
}

function chart(parent, title, x, y, w, h, color) {
  rect(parent, `圖表卡-${title}`, x, y, w, h, C.panel, 8, C.earth);
  label(parent, `圖表標題-${title}`, title, x + 14, y + 8, w - 28, 28, 14, C.coffee, "Semi Bold");
  rect(parent, `圖表底-${title}`, x + 18, y + 44, w - 36, h - 64, { r: 0.985, g: 0.975, b: 0.945 }, 6, C.panel2);
  let last = null;
  const pts = [0.28, 0.36, 0.31, 0.48, 0.55, 0.50, 0.64, 0.60, 0.74, 0.70];
  for (let i = 0; i < pts.length; i++) {
    const px = x + 34 + (w - 68) * i / (pts.length - 1);
    const py = y + h - 34 - pts[i] * (h - 96);
    if (last) {
      const ln = figma.createLine();
      ln.name = `趨勢線-${title}`;
      ln.x = last.x;
      ln.y = last.y;
      ln.resize(Math.max(1, px - last.x), 1);
      ln.rotation = Math.atan2(py - last.y, px - last.x) * 180 / Math.PI;
      ln.strokes = solid(color);
      ln.strokeWeight = 2;
      parent.appendChild(ln);
    }
    last = { x: px, y: py };
  }
}

// 主畫面：以 1920x1080 模擬現場監控大螢幕。
const main = frame("01 主監控畫面 - 2025/04~06", 0, 0, 1920, 1080);
rect(main, "頂部狀態列", 0, 0, 1920, 72, C.coffee, 0);
label(main, "系統名稱", "500RT 螺旋式冰機 AI 節能監控系統", 28, 12, 560, 44, 24, C.white, "Bold");
label(main, "資料期間", "展示資料：2025/04/01 - 2025/06/30｜控制比較：15 分鐘解析度", 620, 16, 680, 36, 14, C.panel);
label(main, "時鐘", "2025/05/20 14:30:00", 1320, 16, 220, 36, 18, C.white, "Semi Bold", "CENTER");
rect(main, "警報正常", 1580, 20, 126, 30, C.green, 15);
label(main, "警報文字", "警報：正常", 1588, 22, 110, 26, 12, C.white, "Semi Bold", "CENTER");
rect(main, "AI節能中", 1720, 20, 126, 30, C.tiffanyDark, 15);
label(main, "AI文字", "AI 節能中", 1728, 22, 110, 26, 12, C.white, "Semi Bold", "CENTER");

rect(main, "左側設備狀態欄", 18, 92, 320, 700, C.panel, 8, C.earth);
label(main, "左欄標題", "設備狀態", 38, 106, 150, 28, 18, C.coffee, "Bold");
metric(main, "現場熱負載", "272.7 RT", 38, 148);
metric(main, "冰機負載率", "54.6 %", 198, 148, 110);
led(main, "冰機運轉", 40, 220, C.green);
label(main, "冰機運轉文字", "冰機運轉 / 高低壓正常", 64, 214, 220, 26, 13, C.earth);
metric(main, "冷凝壓力", "144.8 psig", 38, 268);
metric(main, "蒸發壓力", "36.7 psig", 198, 268, 110);
metric(main, "冰水出水", "7.2 °C", 38, 334);
metric(main, "冰水回水", "12.5 °C", 198, 334, 110);
metric(main, "VFD 頻率", "31.5 Hz", 38, 430);
metric(main, "風扇啟動", "3.71 顆", 198, 430, 110);
metric(main, "冷卻水入冰機", "29.3 °C", 38, 500);
metric(main, "冷卻水出冰機", "32.4 °C", 198, 500, 110);
label(main, "泵狀態", "冰水泵 / 冷卻水泵：運轉中，流量正常", 38, 620, 260, 32, 13, C.earth);

rect(main, "中央PID區", 360, 92, 880, 520, C.panel, 8, C.earth);
label(main, "PID標題", "P&ID 流程圖：冰機 ↔ 五風扇大水塔 ↔ 泵組", 386, 108, 520, 30, 18, C.coffee, "Bold");
rect(main, "螺旋式冰機", 430, 252, 180, 156, { r: 0.965, g: 0.985, b: 0.975 }, 10, C.tiffanyDark);
label(main, "冰機名稱", "螺旋式冰機\\nCH-1", 454, 276, 132, 56, 18, C.coffee, "Bold", "CENTER");
led(main, "CH-1 RUN", 572, 264, C.green);
label(main, "冰機數據", "負載 54.6%\\n高壓 144.8 psig\\n低壓 36.7 psig", 442, 334, 154, 56, 13, C.earth, "Regular", "CENTER");
rect(main, "五風扇水塔", 910, 170, 260, 210, { r: 0.945, g: 0.985, b: 0.972 }, 12, C.tiffanyDark);
label(main, "水塔名稱", "大型冷卻水塔 CT-1", 938, 188, 204, 26, 17, C.coffee, "Bold", "CENTER");
for (let i = 0; i < 5; i++) {
  const x = 940 + i * 44;
  const fan = figma.createEllipse();
  fan.name = `水塔風扇-M${i + 1}`;
  fan.x = x;
  fan.y = 245;
  fan.resize(34, 34);
  fan.fills = solid(i < 4 ? C.green : C.gray);
  fan.strokes = solid(C.tiffanyDark);
  fan.strokeWeight = 2;
  main.appendChild(fan);
  label(main, `風扇編號-M${i + 1}`, `M${i + 1}`, x - 2, 286, 38, 18, 10, C.earth, "Regular", "CENTER");
}
label(main, "水塔數據", "AI 建議 3.71 顆 / 31.5 Hz\\nECWT 29.3 °C | Approach 7.3 °C", 934, 316, 214, 44, 13, C.earth, "Regular", "CENTER");

rect(main, "右側KPI", 1260, 92, 640, 520, C.panel, 8, C.earth);
label(main, "KPI標題", "即時 KPI 與現場調整", 1284, 108, 280, 30, 18, C.coffee, "Bold");
metric(main, "系統 COP", "3.79", 1300, 170);
metric(main, "系統 kW/RT", "0.95", 1490, 170);
metric(main, "負載百分比", "54.6 %", 1680, 170);
rect(main, "現場調整面板", 1284, 300, 588, 260, C.panel2, 8, C.earth);
label(main, "馬達選擇", "風扇馬達選擇：水塔風扇 M3 ▼", 1310, 324, 360, 26, 15, C.coffee, "Semi Bold");
label(main, "滑桿標籤", "現場負載 55%｜冷卻水 Approach 7.3°C", 1310, 372, 420, 24, 13, C.earth);
rect(main, "滑桿1", 1310, 410, 500, 8, C.panel, 4);
rect(main, "滑桿1填滿", 1310, 410, 278, 8, C.tiffany, 4);
rect(main, "滑桿2", 1310, 448, 500, 8, C.panel, 4);
rect(main, "滑桿2填滿", 1310, 448, 365, 8, C.amber, 4);
label(main, "馬達數值", "M3：Hz 31.5 | 電流 4.26 A | PF 0.61 | kW 2.42", 1310, 496, 500, 28, 14, C.coffee, "Semi Bold");

chart(main, "冰機總耗電 kW", 18, 628, 360, 190, C.tiffanyDark);
chart(main, "水塔風扇總耗電 kW", 396, 628, 360, 190, C.green);
chart(main, "黃金曲線與目前 / 建議 ECWT", 774, 628, 360, 190, C.amber);
chart(main, "ECWT / 系統效率 kW/RT", 1152, 628, 360, 190, C.blue);
chart(main, "系統總耗電 kW", 1530, 628, 370, 190, C.coffee);

rect(main, "AI節能比較面板", 18, 836, 1882, 220, C.panel, 8, C.earth);
label(main, "AI節能標題", "AI 節能比較：傳統控制 vs 強化學習 AI 控制", 42, 852, 660, 30, 19, C.coffee, "Bold");
metric(main, "傳統平均", "247.782 kW", 42, 900, 180);
metric(main, "AI平均", "240.428 kW", 250, 900, 180);
metric(main, "平均節省", "7.355 kW", 458, 900, 160);
metric(main, "正節能時段", "98.7 %", 642, 900, 150);
metric(main, "年節省電量", "62,125 kWh/年", 820, 900, 190);
metric(main, "省下金額", "129,220 NT$/年", 1038, 900, 190);
metric(main, "減碳量", "29,449 kg CO2/年", 1260, 900, 210);
chart(main, "累積節省 kWh", 1502, 878, 360, 150, C.tiffanyDark);

// 建立其他五個頁面框架，讓 Figma prototype 可以切換視覺頁面。
const pageTitles = [
  ["02 黃金曲線頁", "黃金曲線：ECWT vs kW/RT"],
  ["03 冷卻水塔控制頁", "冷卻水塔控制曲線"],
  ["04 壓縮機輪值頁", "壓縮機 1/2 輪值與負載"],
  ["05 壓力與安全限制頁", "壓力與 Safety Wrapper"],
  ["06 FDD 故障診斷頁", "FDD 馬達故障診斷"],
];
pageTitles.forEach(([name, title], i) => {
  const f = frame(name, (i % 2) * 1980, 1180 + Math.floor(i / 2) * 1160, 1920, 1080);
  rect(f, "頁首", 0, 0, 1920, 72, C.coffee, 0);
  label(f, "頁標題", title, 32, 14, 620, 40, 24, C.white, "Bold");
  rect(f, "左參數欄", 24, 100, 360, 880, C.panel, 8, C.earth);
  rect(f, "主圖區", 420, 100, 960, 620, C.panel, 8, C.earth);
  rect(f, "右告警欄", 1410, 100, 480, 620, C.panel, 8, C.earth);
  rect(f, "底部表格", 420, 750, 1470, 230, C.panel, 8, C.earth);
  label(f, "參數內容", "現場負載 %\\n冷卻水 Approach\\n風扇馬達下拉 M1-M5\\nHz / 電流 / PF\\n故障類型選擇", 48, 136, 300, 180, 15, C.earth);
  chart(f, `${title} 主趨勢`, 450, 142, 900, 520, i === 4 ? C.red : C.tiffanyDark);
  label(f, "右側內容", "即時警報通知\\n安全限制原因統計\\nAI 建議操作點\\n目前值 / 建議值差異", 1440, 150, 400, 180, 18, C.coffee, "Semi Bold");
  label(f, "表格內容", "Power BI 明細長表：時間、設備、馬達、Hz、A、PF、kW、狀態、AI 建議、Safety Wrapper 原因", 450, 780, 1200, 34, 17, C.coffee, "Semi Bold");
});

return {
  createdNodeIds: page.children.map((node) => node.id),
  frameCount: page.children.length,
  note: "已建立冰機 AI Dashboard Figma 原型框架",
};

