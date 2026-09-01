# Pre-Delivery Self-Check

Walk through every item after implementing. If any item fails, converge and resubmit — do not
deliver with known issues.

## 1. Compare against the same screen

Put the new element next to comparable elements on the same screen: is it bigger, heavier,
brighter, rounder, or thicker?

- **How to check**: compare font size, control height, radius, border width, and shadow strength against neighbouring elements.
- **If it fails**: bring it down to the neighbouring tier. Do not scale the surroundings up to match it.

## 2. No new values

Search the diff for new font size, spacing, radius, shadow, or color literals.

- **How to check**: grep the diff for `px`, `#`, `rgb(`, `border-radius`, `box-shadow`, and confirm each one has a token alternative.
- **If it fails**: replace with the existing token. If a new value is truly needed, confirm it is a reusable step, not a one-off magic number.

## 3. Nothing is shouting

Remove the element in your head. Can the function still be found? If removing it hides the
function, the layout is the real problem — do not compensate by making things louder.

- **If it fails**: fix discoverability with position and grouping first, then reduce visual weight.

## 4. Is the primary action unique

Is there only one solid accent button on the screen? Are settings, toggles, tools, and
secondary entries already reduced to icon buttons or text links?

- **If it fails**: demote everything that is not primary to outlined / icon / text link.

## 5. Are icons recognizable at a glance

- Can you tell what it means without reading the label? If not, the metaphor is wrong.
- Do the other icons on screen share the same library, size, stroke width, and cap style?
- **If it fails**: switch to a standard symbol from a mature library, and unify stroke width and size.

## 6. Does it hold in both themes

Check light and dark separately: contrast passes, no hardcoded light backgrounds, borders and
dividers visible but not harsh in both.

- **If it fails**: map through theme variables.

## 7. Is it better without the decoration

Try deleting the gradient, shadow, illustration, decorative icon, and extra whitespace. Does
density and readability improve?

- **If it fails**: delete it. Delete is the default answer.

---

# Anti-Patterns

| Anti-pattern | Looks like | Do this instead |
|---|---|---|
| Emphasis inflation | Three or four solid accent buttons on one screen | Keep one primary, demote the rest |
| Forked scale | Two cards of the same kind with different padding | Unify onto one token step |
| Mixed icon sets | Two libraries, one with a heavier stroke | One library, one stroke-width |
| Invented metaphor | A bespoke icon nobody can read | Standard symbol, with a label if needed |
| Marketing page leaks into admin | Big headline, subhead, illustrated empty state on a table page | Drop the illustration, demote the heading |
| Stacked shadows | Layered `box-shadow` for "depth" | 1px border plus dividers |
| Show-off motion | Scaling modal entrance, ripple bursts on click | 150–250ms linear feedback, or none |
| Anthropomorphic empty state | Large illustration plus cute copy | Small icon, one line, one action |
| Hardcoded color | `#e5e7eb` in a component, broken in dark mode | Use theme variables |
| Wrapper for styling | Two extra divs to produce one gap | Use the existing spacing utility or token |
