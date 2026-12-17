// 這裡集中放可以修改的資料：品牌、方案、時段。改完重新打包即可。
export const BRAND = { name: 'Amadeus', tagline: '體適能指導・運動按摩放鬆', line: 'amadeus_0317', ig: 'amadeus_0317' }

// Google 日曆預約時間表（真正鎖定時段的地方）
export const BOOKING_URL = 'https://calendar.app.google/SfnNsmrPXX8X8yus7'

// 可預約的方案（預約表單的選單）
export const OPTIONS = [
  { id: 'trial', name: '一對一體驗課 60 分', price: 800 },
  { id: 'pt1', name: '一對一體適能指導 60 分', price: 1400 },
  { id: 'pt5', name: '一對一 5 堂方案', price: 6750 },
  { id: 'pt10', name: '一對一 10 堂方案', price: 13000 },
  { id: 'pt20', name: '一對一 20 堂方案', price: 24000 },
  { id: 'duo', name: '雙人課程 60 分', price: 1800 },
  { id: 'group', name: '小團體課 3–4 人 60 分（每人）', price: 650 },
  { id: 'm30', name: '運動按摩放鬆 30 分', price: 800 },
  { id: 'm60', name: '運動按摩放鬆 60 分', price: 1400 },
  { id: 'm90', name: '運動按摩放鬆 90 分', price: 1900 },
  { id: 'combo', name: '訓練＋放鬆組合 90 分', price: 2000 },
  { id: 'plan', name: '個人化 4 週課表（線上）', price: 1800 },
]

export const SERVICES = {
  train: [
    { id: 'trial', title: '一對一體適能指導', mins: '60 分鐘', who: '想開始運動的新手、上班族、銀髮族、增肌減脂',
      points: ['第一堂先做動作檢測，了解你的習慣與目標', '依程度安排肌力、心肺與柔軟度訓練', '每堂課後提供居家練習重點'],
      price: [['體驗課', 800], ['單堂', 1400]],
      deals: [['5 堂・效期 2 個月', 6750], ['10 堂・效期 4 個月，送 30 分鐘放鬆', 13000], ['20 堂・效期 6 個月，送 60 分鐘放鬆＋4 週課表', 24000]] },
    { id: 'duo', title: '雙人與小團體課', mins: '60 分鐘', who: '朋友、伴侶、家人或同事一起練',
      points: ['依每個人的程度分別調整強度', '互相陪伴，比較容易養成習慣', '小團體 3 人以上成班'],
      price: [['雙人（兩人合計）', 1800], ['小團體（每人）', 650]],
      deals: [['雙人 10 堂', 16000]] },
    { id: 'plan', title: '個人化 4 週課表', mins: '線上', who: '習慣自己練、想要有方向的人',
      points: ['依你的目標與現有器材設計', '4 週循序漸進的訓練計畫', '練習期間可線上回報與調整'],
      price: [['單次', 1800]], deals: [] },
  ],
  relax: [
    { id: 'm60', title: '運動按摩放鬆調整', mins: '30／60／90 分鐘', who: '訓練後、久坐族、跑者與球類愛好者',
      points: ['施作前先了解你的活動習慣與想放鬆的部位', '依需求安排局部或全身放鬆', '搭配伸展與活動度練習建議'],
      price: [['30 分鐘', 800], ['60 分鐘', 1400], ['90 分鐘', 1900]], deals: [] },
    { id: 'combo', title: '訓練＋放鬆組合', mins: '90 分鐘', who: '想一次練完也鬆完的人',
      points: ['60 分鐘體適能訓練', '接著 30 分鐘運動按摩放鬆', '同一個時段完成，省去來回'],
      price: [['單次', 2000]], deals: [['5 次', 9500]] },
  ],
}

export const PLACES = [
  { id: 'zs', name: '台北中山／松江南京', note: '主要據點' },
  { id: 'bq', name: '新北板橋江子翠', note: '副據點' },
  { id: 'home', name: '到府服務', note: '另加車馬費 NT$200–300' },
]
