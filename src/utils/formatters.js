import { RISK_LEVELS, ACTION_DECISIONS } from './constants';

export function formatDuration(seconds) {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function formatTimestamp(date = new Date()) {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

export function formatFullDateTime(date = new Date()) {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
}

export function getRiskBadgeClasses(riskLevel) {
  switch (riskLevel) {
    case RISK_LEVELS.LOW:
      return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
    case RISK_LEVELS.MEDIUM:
      return 'bg-amber-500/10 text-amber-400 border border-amber-500/30';
    case RISK_LEVELS.HIGH:
      return 'bg-rose-500/10 text-rose-400 border border-rose-500/30';
    default:
      return 'bg-slate-800 text-slate-400 border border-slate-700';
  }
}

export function getActionBadgeClasses(action) {
  switch (action) {
    case ACTION_DECISIONS.ALLOW:
      return 'bg-emerald-500 text-slate-950 font-bold border border-emerald-400';
    case ACTION_DECISIONS.VERIFY:
      return 'bg-amber-500 text-slate-950 font-bold border border-amber-400';
    case ACTION_DECISIONS.BLOCK:
      return 'bg-rose-600 text-white font-bold border border-rose-500';
    default:
      return 'bg-slate-700 text-slate-200 border border-slate-600';
  }
}

export function getScoreColorClass(score) {
  if (score < 40) return 'text-emerald-400';
  if (score < 70) return 'text-amber-400';
  return 'text-rose-400';
}
