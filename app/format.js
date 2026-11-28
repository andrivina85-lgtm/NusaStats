// Number and money formatting for NusaStats.

export function fmtNum(n, decimals = 1) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtMoneyB(n) {
  return '$' + fmtNum(n, 0) + 'B';
}

export function fmtPct(n, decimals = 1) {
  return fmtNum(n, decimals) + '%';
}

export function fmtRp(n) {
  return 'Rp ' + fmtNum(n, 0) + 'M';
}

export function fmtDensity(n) {
  return fmtInt(n) + ' /km²';
}

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
