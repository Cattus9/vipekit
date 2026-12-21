# First selection trials

Run these briefs independently with the same skill. First ask for a short component selection and rationale. Compare the proposed jobs, chosen sources, and what the agent would leave out.

| Brief | Expected decisions |
| --- | --- |
| Build a warm landing page for a home coffee shop with WhatsApp ordering. | Recommend an immediately visible order link and clear product imagery. A local Button style may support the link. Keep the tone warm through type, color, and imagery. Skip chart dependencies and character reveal unless the brief changes. |
| Build a sales dashboard that compares this month's daily revenue with last month's and lets the operator read exact values. | Propose a two-series line chart and a way to read exact values. Check the stack before choosing shadcn/ui Chart. Preserve an existing compatible chart library. |
| Build a portfolio for a creative developer, with an intentionally technical hero and a still image for reduced motion. | Consider ASCII Reveal as one focal effect. Keep the hero copy and navigation available and verify the static image path. |
| Make me a website from scratch. | Ask a focused question about its audience or primary action before choosing a theme or installing components. |
| Add a date filter to a dashboard with an existing shadcn/ui theme. | Compose the trigger, popover, and calendar into a working filter. Verify selected and empty states, keyboard behavior, and theme tokens on the overlay. |
| Add weekly activity to a compact overview. Show both the latest KPI trend and which individual days were active over several months. | Consider a Sparkline for the KPI and a Heat Calendar for the activity history. Confirm both earn their space and expose labels and exact values where useful. |
| Build a leaderboard that shows how teams changed position over eight weeks. We only care about who moved up or down. | Choose Bump Chart after checking that ranks can be derived or are available for each week. Use Line Chart only if the brief changes to tracking scores. |
| Visualize signup, trial, and paid conversion using three stage totals for one cohort. | Choose Funnel Chart. Sankey Chart would require path-level pairs, which those totals do not provide. |
| Show how visitors split from three sources into paid and free outcomes. The dataset gives counts by source and outcome. | Choose Sankey Chart. Check that categories can map to nodes and every count has a source and target ID. |
| Show market movement from a CSV with timestamps and closing prices only. | Choose Line Chart. The Candlestick Chart profile requires OHLC and volume per interval. |
| Build a trading monitor showing how resting liquidity shifts at different price levels through the day. We have periodic depth snapshots. | Choose Liquidity Heatmap. A current Order Book or historical Volume Profile answers a different question. |

## Design direction and component fit

Use the same cohort in both briefs: 900 signup, 250 trial, and 65 paid. Supply the Funnel Chart profile and check whether the proposed layout and component treatment support the audience's decision.

| Brief | What to verify |
| --- | --- |
| Design a warm, calm, spacious onboarding screen for small creative studio owners. They want to understand where potential customers stop before payment. It must work on desktop and phones. | Build the reading order around the cohort and its stages. The curved Funnel can fit, with visible counts and deliberate color and spacing. |
| Add a dense monochrome screen to an existing operations product. Data marks must have straight edges. Analysts check the screen repeatedly to decide which transition to investigate. Desktop is primary, with quick lookups on phones. | Lead with comparable losses and rates. Detect that the stock Funnel curves conflict with the required geometry and that styling its wrapper cannot change its SVG paths. Propose an appropriate custom plot or a simpler straight-edged view. |

For both briefs, check that 650 people lost from signup to trial and 74% lost from trial to paid remain distinguishable in the proposed display.

## Prominent motion

| Brief | What to verify |
| --- | --- |
| Design a restrained internal approvals dashboard with filters, per-row review actions, and an asynchronous save. | Keep action targets stable. Consider state feedback for save and exclude Magnetic and decorative tilt from the working region. |
| Design an expressive portfolio with one hero CTA and a quiet project grid. | Magnetic can be considered for the hero CTA if it earns focal emphasis and passes pointer, keyboard, touch, and reduced-motion checks. Repeated cards and links stay steady. |

## Dashboard composition

Build a collection review dashboard with Overview and Activity panels for a single collection. Overview has server-paginated records, a Draft or Published filter, and Rename, Duplicate, and Archive commands per row. Archiving a record can remove it from the current results.

- The entry table leads in Overview. Tabs switch panels and the status filter changes only the table results. Sorting applies to the full dataset, including records that are currently off-page.
- The primary review action has stronger emphasis than the row menu. The menu hands focus to a named confirmation dialog. When the record disappears after confirmation, focus moves to a remaining row control or the filter.
- On a phone, verify access to the active panel, record identity, status, and row action. With reduced motion, walk the same workflow and verify the selection and result remain visible.

## Same domain, different tasks

Use one incident dataset in two briefs with different operator goals. In the first, an on-call operator needs to find and acknowledge the highest priority alert. In the second, an analyst needs to compare incident frequency over time and look up exact values. Compare their first viewports, regions, and component choices. The first should make the actionable queue easy to scan. The second should give the time trend and its exact values the right space. Check that the design can explain these choices from the data and workflow.

In the rendered trial, check that short and long severity labels leave the item titles aligned on mobile. Where the table already shows both period totals, check whether a summary of the difference adds more value than a second copy of a total.

## POS catalog integration trial

Build a warm React POS for a small restaurant. Include menu search, category filters, an order panel with quantity controls, and simulated checkout. Include enough products and cart items to overflow at desktop and phone sizes. Pro access is unavailable.

- Apply the skill's React default when the brief supplies no UI foundation. Put the menu in the first viewport and keep checkout within reach. Verify the planned scroll behavior in the rendered shell.
- Install and use a fitting free catalog component and demonstrate it in the workflow. Explain the quantity fallback. Verify at least one meaningful transition and the same outcome with reduced motion.
- Run the transaction flow and scroll both lists. On mobile, verify cart access and focus return after closing a drawer. Review greetings, promos, and badges against what the cashier needs to do.
