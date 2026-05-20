// 由 chiller-project 2/data/processed/動態圖表_水塔風扇長表.csv 推算出的水塔風扇馬達額定值。
// 推算方式：
// 1. 只取運轉狀態、電壓/電流/PF/頻率/耗電皆有效的資料列。
// 2. 使用 VFD 風扇立方律：額定kW = 實測耗電kW / (實測Hz / 60Hz)^3。
// 3. 五顆風扇的中位推算值皆為 7.5 kW，因此本儀表板不再使用 Claude Design 網址中的 4.0 kW 暫值。
window.CHILLER_MOTOR_RATING = {
  source: "data/processed/動態圖表_水塔風扇長表.csv",
  method: "運轉列以 VFD 立方律 P = Prated * (Hz / 60)^3 回推",
  voltageV: 380,
  ratedHz: 60,
  ratedKw: 7.5,
  medianPowerFactor: 0.86,
  maxObservedHz: 53.7,
  maxObservedKw: 5.38,
  fans: {
    M1: { label: "水塔風扇1", ratedKw: 7.5, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 5.38, maxObservedCurrentA: 9.37 },
    M2: { label: "水塔風扇2", ratedKw: 7.5, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 5.38, maxObservedCurrentA: 9.37 },
    M3: { label: "水塔風扇3", ratedKw: 7.5, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 5.38, maxObservedCurrentA: 9.37 },
    M4: { label: "水塔風扇4", ratedKw: 7.5, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 5.38, maxObservedCurrentA: 9.37 },
    M5: { label: "水塔風扇5", ratedKw: 7.5, ratedHz: 60, medianPowerFactor: 0.87, maxObservedHz: 53.7, maxObservedKw: 5.38, maxObservedCurrentA: 9.37 }
  }
};
