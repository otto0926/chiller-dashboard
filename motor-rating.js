// Cooling tower fan motor rating for the dashboard FDD model.
// 15 HP = 11.19 kW nominal motor rating. The observed healthy electrical load
// is modeled from the previous 7.5 kW field thresholds scaled by rating ratio.
window.CHILLER_MOTOR_RATING = {
  source: "engineering override: cooling tower fan motors changed to 15 HP",
  method: "VFD fan power P = healthyKwAtHz, thresholds scaled from field table by ratedKw / 7.5",
  voltageV: 380,
  ratedHz: 60,
  ratedHp: 15,
  ratedKw: 11.19,
  medianPowerFactor: 0.86,
  maxObservedHz: 53.7,
  maxObservedKw: 8.03,
  fans: {
    M1: { label: "Cooling tower fan 1", ratedKw: 11.19, ratedHp: 15, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 8.03, maxObservedCurrentA: 13.98 },
    M2: { label: "Cooling tower fan 2", ratedKw: 11.19, ratedHp: 15, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 8.03, maxObservedCurrentA: 13.98 },
    M3: { label: "Cooling tower fan 3", ratedKw: 11.19, ratedHp: 15, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 8.03, maxObservedCurrentA: 13.98 },
    M4: { label: "Cooling tower fan 4", ratedKw: 11.19, ratedHp: 15, ratedHz: 60, medianPowerFactor: 0.86, maxObservedHz: 53.7, maxObservedKw: 8.03, maxObservedCurrentA: 13.98 },
    M5: { label: "Cooling tower fan 5", ratedKw: 11.19, ratedHp: 15, ratedHz: 60, medianPowerFactor: 0.87, maxObservedHz: 53.7, maxObservedKw: 8.03, maxObservedCurrentA: 13.98 }
  }
};
