import { RiskLevel, type SignalFilter } from '@astronomer-app/signals';

// Optional filters, read from the environment. With none set, the example
// receives every signal your account is sent.
//
//   SIGNAL_SYMBOLS=SPY,NVDA   only these underlyings
//   SIGNAL_OPTION_TYPE=C      only calls (C) or only puts (P)
//   SIGNAL_RISK_LEVELS=1      only these risk levels (1 = low, 2 = medium)
//
// A filter only narrows. Medium-risk signals are sent only after you turn them
// on in your Astronomer Account Settings, whatever SIGNAL_RISK_LEVELS says.
export function readSignalFilter(
  env: NodeJS.ProcessEnv = process.env,
): SignalFilter {
  const filter: SignalFilter = {};

  const symbols = readList(env.SIGNAL_SYMBOLS);
  if (symbols) {
    filter.symbols = symbols.map(symbol => symbol.toUpperCase());
  }

  const optionType = env.SIGNAL_OPTION_TYPE?.trim().toUpperCase();
  if (optionType) {
    if (optionType !== 'C' && optionType !== 'P') {
      throw new Error('SIGNAL_OPTION_TYPE must be C (calls) or P (puts)');
    }
    filter.optionType = optionType;
  }

  const riskLevels = readList(env.SIGNAL_RISK_LEVELS);
  if (riskLevels) {
    filter.riskLevels = riskLevels.map(toRiskLevel);
  }

  return filter;
}

export function describeSignalFilter(filter: SignalFilter): string {
  const parts: string[] = [];

  if (filter.symbols) {
    parts.push(`symbols ${filter.symbols.join(', ')}`);
  }
  if (filter.optionType) {
    parts.push(filter.optionType === 'C' ? 'calls only' : 'puts only');
  }
  if (filter.riskLevels) {
    parts.push(`risk levels ${filter.riskLevels.join(', ')}`);
  }

  return parts.length > 0
    ? `Signal filter: ${parts.join('; ')}`
    : 'Signal filter: none (every signal your account is sent)';
}

function readList(value: string | undefined): string[] | null {
  const items = (value ?? '')
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);

  return items.length > 0 ? items : null;
}

function toRiskLevel(value: string): RiskLevel {
  const level = Number(value);

  if (level !== RiskLevel.Low && level !== RiskLevel.Medium) {
    throw new Error(
      'SIGNAL_RISK_LEVELS must be a comma-separated list of 1 (low) and 2 (medium)',
    );
  }

  return level;
}
