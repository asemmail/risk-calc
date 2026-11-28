const balanceInput = document.getElementById("balance");
const riskPercentInput = document.getElementById("riskPercent");
const entryPriceInput = document.getElementById("entryPrice");
const stopLossInput = document.getElementById("stopLoss");
const takeProfitInput = document.getElementById("takeProfit");
const contractSizeSelect = document.getElementById("contractSize");

const errorBox = document.getElementById("errorBox");
const riskAmountEl = document.getElementById("riskAmount");
const positionSizeEl = document.getElementById("positionSize");
const stopDistanceEl = document.getElementById("stopDistance");
const rrRatioEl = document.getElementById("rrRatio");

function calculate() {
  const balance = parseFloat(balanceInput.value);
  const riskPercent = parseFloat(riskPercentInput.value);
  const entry = parseFloat(entryPriceInput.value);
  const stopLoss = parseFloat(stopLossInput.value);
  const takeProfit = parseFloat(takeProfitInput.value);
  const contractSize = parseFloat(contractSizeSelect.value);

  if (
    isNaN(balance) || balance <= 0 ||
    isNaN(riskPercent) || riskPercent <= 0 ||
    isNaN(entry) || entry <= 0 ||
    isNaN(stopLoss) || stopLoss <= 0
  ) {
    showError("Please enter valid positive numbers for balance, risk, entry, and stop loss.");
    return;
  }

  const distance = Math.abs(entry - stopLoss);
  if (distance === 0) {
    showError("Entry price and Stop Loss cannot be identical.");
    return;
  }

  hideError();

  const riskMoney = balance * (riskPercent / 100);
  const units = riskMoney / (distance * contractSize);

  riskAmountEl.textContent = `$${riskMoney.toFixed(2)}`;
  positionSizeEl.textContent = units.toFixed(2);
  stopDistanceEl.textContent = distance.toFixed(5).replace(/\.?0+$/, "");

  if (!isNaN(takeProfit) && takeProfit > 0) {
    const isLong = entry > stopLoss;
    const validTP = isLong ? takeProfit > entry : takeProfit < entry;

    if (validTP) {
      const rewardDistance = Math.abs(takeProfit - entry);
      const rr = rewardDistance / distance;
      rrRatioEl.textContent = `1 : ${rr.toFixed(2)}`;
    } else {
      rrRatioEl.textContent = "Invalid TP";
    }
  } else {
    rrRatioEl.textContent = "—";
  }
}

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.hidden = false;
}

function hideError() {
  errorBox.hidden = true;
}

[
  balanceInput,
  riskPercentInput,
  entryPriceInput,
  stopLossInput,
  takeProfitInput,
  contractSizeSelect,
].forEach((el) => el.addEventListener("input", calculate));

calculate();