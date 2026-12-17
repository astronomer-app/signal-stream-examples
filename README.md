# Signal Stream Examples

Runnable examples that consume [Astronomer](https://astronomerapp.com) **Signal Stream** — receiving open trading signals as they're created and turning each one into a broker order.

New to Signal Stream? Start with the [`@astronomer-app/signals`](https://www.npmjs.com/package/@astronomer-app/signals) client.

## Examples

Organized by broker, then language. Each example is **self-contained** — copy the folder, add your keys, and run it.

| Broker | Node | Go | Python |
|--------|------|----|--------|
| Alpaca | [`alpaca/node`](alpaca/node) | _planned_ | _planned_ |
| E*TRADE | [`etrade/node`](etrade/node) | — | — |
| Charles Schwab | [`schwab/node`](schwab/node) | — | — |
| Tradier | [`tradier/node`](tradier/node) | — | — |
| Interactive Brokers | _planned_ | — | — |

Schwab's Trader API is the successor to the retired TD Ameritrade and
thinkorswim APIs — [`schwab/node`](schwab/node) is the example to start from if
you are migrating off either.

Tradier authenticates with a static bearer token and offers a full paper-trading
sandbox, so [`tradier/node`](tradier/node) has no authorization flow to work
through — it is the quickest of these to get running end to end.

## How these are meant to be used

Each example is a standalone project with its own manifest (`package.json`, `go.mod`, …), its own `README`, and its own `.env.example`. They pin the **published** Signal Stream client, so nothing here depends on any Astronomer internal repo — you can lift a single folder straight into your own service.

Every example runs in a **dry-run** mode with no broker keys (signals are logged, no orders sent) so you can watch the flow before trading. Where the broker offers one, examples default to a **paper/sandbox** endpoint. Schwab does not offer one, so that example additionally requires an explicit opt-in flag before it will trade.

> ⚠️ These are examples, not production trading systems. Read each example's "Going to production" notes before pointing one at a live account.

## Risk levels and filters

Every signal carries a risk level: `1` (low) or `2` (medium). Low-risk signals are always sent. Medium-risk signals are sent only after you turn them on in your Astronomer Account Settings.

Each example can also narrow what it receives with three optional settings in its `.env`: `SIGNAL_SYMBOLS`, `SIGNAL_OPTION_TYPE` and `SIGNAL_RISK_LEVELS`. A filter only narrows what your account is sent. See the "Filter signals" section of each example's `README`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the layout rules and what a new example needs.

## License

[MIT](LICENSE)
