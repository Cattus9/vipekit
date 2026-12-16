# Chart selection

Start with the question the reader needs to answer. Compare it to the input below, then open the matching profile. If a specialized chart requires data the project lacks, choose the closest honest representation. An existing chart library that meets the brief can stay in use.

## Compare and track

| Choose | When the reader needs | Input that distinguishes it |
| --- | --- | --- |
| [Bar Chart](beui/bar-chart.md) | Compare magnitudes across categories | A value per category, optionally multiple aligned series |
| [Line Chart](beui/line-chart.md) | Follow absolute values across time or compare series on axes | Ordered samples and shared labels |
| [Sparkline](beui/sparkline.md) | Scan a single trend inside a card or table row | One ordered numeric series, with little room for axes |
| [Bump Chart](beui/bump-chart.md) | See which entities gained or lost rank | Comparable ranks per period, or values from which to compute ranks |

## Parts, stages, and paths

| Choose | When the reader needs | Input that distinguishes it |
| --- | --- | --- |
| [Donut Chart](beui/donut-chart.md) | Read a few shares of one total | One snapshot, few categories |
| [Treemap](beui/treemap.md) | Scan a compact breakdown with many categories or groups | One snapshot, positive leaf values, optional hierarchy |
| [Composition Chart](beui/composition-chart.md) | See how the mix changes across periods | Values per period and contributor |
| [Funnel Chart](beui/funnel-chart.md) | Find drop-off between ordered stages | Counts per stage for the same cohort |
| [Sankey Chart](beui/sankey-chart.md) | Follow quantities that split or merge | Weighted source-to-target pairs |

## Activity and service history

| Choose | When the reader needs | Input that distinguishes it |
| --- | --- | --- |
| [Heat Calendar](beui/heat-calendar.md) | Find active days, streaks, and gaps | Day-level activity mapped into calendar weeks |
| [Status Bar](beui/status-bar.md) | Scan uptime and incidents by period | Discrete status per interval |
| [Returns Calendar](beui/returns-calendar.md) | Compare monthly investment performance | Signed monthly percentages by year |

## Market data and forecasts

| Choose | When the reader needs | Input that distinguishes it |
| --- | --- | --- |
| [Candlestick Chart](beui/candlestick-chart.md) | Inspect the trading range and price direction per interval | Open, high, low, close, and volume. Use Line Chart if you only have closing prices. |
| [Order Book](beui/order-book.md) | Inspect bid and ask depth now | Current bid and ask rows with price and size |
| [Liquidity Heatmap](beui/liquidity-heatmap.md) | See when and where resting depth clusters | Price-level sizes over multiple snapshots |
| [Volume Profile](beui/volume-profile.md) | See where trading volume accumulated | Executed trading volume aggregated into price bins |
| [Price Target Fan](beui/price-target-fan.md) | Compare named price targets against actuals | Current price and exactly three targets. Historical prices are optional. |

These profiles cover the 17 React web charts in the [official beUI index](https://beui.dev/charts/).
