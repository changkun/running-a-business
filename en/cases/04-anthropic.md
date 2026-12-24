---
status: done
synopsis: "A net loss of 104 billion dollars in nine months, and an operating loss of only 1.26 billion: find in the prospectus where the difference comes from, then decide whether this supplier has to be replaced."
---
# Anthropic’s Prospectus {#sec-c-anthropic}

Anthropic is an artificial intelligence company in the United States. It went public on November 19, 2026. Its prospectus shows a net loss of 104 billion dollars for the first 9 months of 2026, while the main business lost only 1.26 billion. This case finds in three steps where the difference comes from, and judges what the number means for a small company that uses its product.

This is only an exercise in reading statements. It does not assess the shares. Every number can be checked against the prospectus by its page number.

## Background and numbers

Anthropic develops models called Claude and sells them to businesses and private persons. Most customers pay by usage, and some subscribe by the month. Its largest expense is compute, that is, computing equipment that it rents or buys.

A prospectus is the document a company has to publish before it sells shares to the public. It contains audited annual accounts, the risks and the ownership arrangements. All numbers below come from the [final version of the prospectus](https://d18rn0p25nwr6d.cloudfront.net/CIK-0002130357/fc74bbe5-3795-4e9a-84b0-c1a6da5e9e0a.html), filed on November 19, 2026; page numbers are in parentheses. The accounts follow the American standard. The annual numbers are audited. The numbers for the 9 months of 2026 and for the quarters are not.

| $ million | 2024 | 2025 | January to September 2026 |
| --- | --- | --- | --- |
| Revenue | 386 | 4,585 | 33,242 |
| Operating loss | −2,980 | −8,060 | −1,260 |
| Change in fair value of convertible notes and similar items | −5,434 | −34,308 | −94,324 |
| Net loss | −8,309 | −41,965 | −104,039 |
| Operating cash flow | −5,692 | −2,637 | +6,569 |

The income statement is on page 154 and the cash flow on page 177. A few other numbers will be needed later:

- On September 30, cash and short-term investments came to 131.845 billion dollars (page 169)
- From the listing and a private placement at the same time (shares sold only to selected investors), the company expected to receive about 104.8 billion dollars net (page 21)
- Purchase and lease commitments already signed came to about 900.9 billion dollars, almost all of it for compute and infrastructure (pages 144 and 178)

## The decision

Suppose you run a software company of 12 people. Your product uses Anthropic’s models, and you pay every month by usage. At the end of November 2026 you see a headline: “Net loss of more than 100 billion dollars in nine months”. Your partner asks: if the supplier is losing this much, should we not change at once?

You have three options:

- **Change at once**: stop development for two months and move to another company’s model
- **Ignore it**: the company has just gone public, nothing will happen
- **Find out first, then prepare an alternative**: spend half a day reading the prospectus, and write down in which situations you would change

## Principles used

- @sec-accounting: four levels of profit, change in fair value, gross and net, see [+@sec-accounting]
- @sec-capital: who provided the money, and who bears the price of it, see [+@sec-capital]

The order in which to read statements is in [+@sec-p-books], and the steps for reading a prospectus are in [+@sec-p-reports].

## Analysis

### Step 1: look at the operating loss first

The net loss is the last line of the income statement, and items that have nothing to do with the main business are mixed into it. First go up to the operating loss: 1.26 billion dollars, or 3.8% of revenue. For the whole of 2025 it was 176% of revenue.

By quarter, the change is clearer (quarterly numbers on pages 168 to 169):

| $ million | Revenue | Operating profit or loss | Net loss |
| --- | --- | --- | --- |
| Fourth quarter of 2025 | 2,040 | −2,836 | −16,858 |
| First quarter of 2026 | 4,731 | −1,667 | −14,439 |
| Second quarter of 2026 | 11,555 | +974 | −66,309 |
| Third quarter of 2026 | 16,956 | −567 | −23,291 |

In the second quarter the main business earned 974 million dollars, an operating margin of 8.4%, and yet the net loss was the largest of the four quarters. If you look only at the net loss, you reach the opposite of what the business shows.

### Step 2: from the operating loss to the net loss

In the first 9 months of 2026 there are four items between the two:

| Item | $ million |
| --- | --- |
| Operating loss | −1,260 |
| Interest income | +2,359 |
| Change in fair value of convertible notes and similar items | −94,324 |
| Other, net | −10,397 |
| Income tax | −417 |
| **Net loss** | **−104,039** |

The change in fair value is 91% of the net loss. “Other, net” also has mainly to do with valuation. It comes from arrangements in which several partners promised to buy shares and notes in the future (pages 157 to 158).

```{figure}
//| figure: prospectus-page
//| label: fig-prospectus-page
//| fig-cap: "A sketch of the income statement page in the prospectus. The numbers are from page 154, and gray strokes stand for lines this chapter does not quote."
```

A convertible note is a loan whose lender does not have to ask for the money back, but can exchange it for shares at a price agreed in advance. Why does it bring a larger loss the more the company is worth? A small example shows it. A company has borrowed 100 euros and agreed that the loan can be exchanged for 100 shares at 1 euro each. Later each share is worth 5 euros, and the note in the lender’s hands is worth 500 euros. The company values this debt again at the market price. The debt goes from 100 to 500 euros, and the additional 400 euros are recorded as a loss. The company has not paid out a cent.

In the prospectus it is the same, only with larger numbers. The notes are held by Amazon. The agreed prices are 2.0928 and 5.0478 dollars a share, and if all were converted, they would come to about 1.84 billion shares (page 173). The issue price was 83 dollars a share. The principal of the notes is only 6.203 billion dollars; on September 30 they were on the books at a fair value of 130.502 billion, 21 times the principal (pages 173 and F-6). The prospectus says directly that the change in fair value comes mainly from the rise in the company’s valuation (page 154).

So these 94.3 billion dollars say what the shares are worth today that have to be given for money raised early on at a low agreed price. They do not say how much the main business lost.

### Step 3: look at the cash, then at what has to be paid later

Items for which no cash was paid can be added back in the cash flow statement:

| Item | $ million |
| --- | --- |
| Net loss | −104,039 |
| Change in fair value of the notes and similar items added back | +94,324 |
| Recognition and changes of other financial instruments added back | +10,277 |
| Share-based pay added back | +3,255 |
| Donation commitments, depreciation and others added back | +2,325 |
| Receivables, payables, leases and other changes | +427 |
| **Operating cash flow** | **+6,569** |

The last four rows combine lines of the cash flow statement in the prospectus. In these 9 months, the daily business brought in cash.

But a positive operating cash flow alone does not show that there will be no pressure later. The prospectus also states the commitments: about 900.9 billion dollars, of which about 70.7 billion fall due in the 12 months after September 2026 and about 451.6 billion arise by the end of 2030 (page 144). Whoever quotes this total has to add two things: about 186.2 billion belong to arrangements that can be ended, or that begin only when conditions are met; and another 150 to 175 billion have no fixed amount and are not included (page 178).

The prospectus itself points to the risk: most revenue depends on usage and many customers have no long-term contract, while the commitments for compute run over many years and have to be paid whether it is used or not (page 40). This is the problem of fixed cost in [+@sec-fixed]: when demand falls, revenue falls at once, and spending does not.

### Revenue is recorded gross

Before you compare two companies, you also have to see how revenue is recorded. The way of recognizing it changes revenue and margins. It does not change the operating loss.

When Anthropic sells through cloud platforms, it records the whole amount the customer pays as revenue and the platform’s share as a sales expense. The reason it gives is that it signs the contract with the customer, sets the price and provides the service, and so is the principal in the transaction (page F-22). In 2025 these sales were 47% of revenue (page 62), which at this share is about 2.15 billion dollars. The prospectus does not list the platforms’ share for that year separately. Reuters estimates it at about 350 million dollars ([Reuters report](https://www.thestar.com.my/tech/tech-news/2026/09/30/exclusive-anthropic-ipo-prospectus-lays-bare-deep-dependence-on-big-tech-partners)).

If the company were only an agent, it could record only the net amount after this share as revenue. The net column in the table below is an estimate:

| 2025 | Gross (actual) | Net (estimate) |
| --- | --- | --- |
| Revenue ($ billion) | 4.59 | 4.23 |
| Operating loss ($ billion) | 8.06 | 8.06 |
| Operating loss ÷ revenue | 176% | 190% |

Before comparing two companies, first make sure that they recognize revenue in the same way.

### For the gross margin rate, look at the categories first

The notes to the accounts state the cost of revenue (page F-41). The gross margin rate worked out from it is −95% for 2024, 40% for 2025 and 86% for the first 9 months of 2026. This number cannot be compared directly with other software companies. Cost of revenue here includes only the compute used to serve customers. Compute for training and research is in research and development, and compute for free users and the platforms’ share are in sales expenses. The company also says that it plans compute as a whole (page 152). See first which costs come below the gross margin, and then compare gross margin rates.

### Comparing the three options

For a small company, the supplier’s net loss is not the most pressing question. What matters is whether it will stop the service, raise prices, or withdraw the version you depend on.

| Worry | What the prospectus shows | What it means for you |
| --- | --- | --- |
| It cannot pay and stops the service | Cash and short-term investments of 131.8 billion dollars, about 70.7 billion of commitments due in the next 12 months | The money at hand is more than these commitments, but wages and other daily spending are not counted. A few years from now it depends on demand, which cannot be judged today |
| Prices change | The company states that it has changed its pricing in the past and may do so again (page 65) | A direct effect on your gross margin |
| Old models are withdrawn, usage limits change | The company lists forced migration and usage limits as risks (page 37) | Time is needed to test again |

- **There is no basis for changing at once**. The number in the headline comes almost entirely from changes in valuation. Changing takes two months, and a new supplier may carry the same risks in price and versions
- **Ignoring it is wrong too**. The things to worry about are price and versions. They have nothing to do with the net loss and exist today
- **Preparing an alternative fits best**. It costs a limited amount and is useful with any supplier

### Decision

Stay with the supplier, and write down three things:

1. Test another company’s model on 100 of your own real tasks, record quality and cost, and repeat this every quarter
2. Conditions for changing: the variable cost per customer rises by 20% or more, or a notice of withdrawal arrives and the replacement version does not pass the test
3. Every half year, look at the supplier’s operating cash flow and the commitments due within a year, and not at headlines about the net loss

How to make a table of suppliers and a plan for changing is in [+@sec-p-suppliers].

## The result

As of December 24, 2026, the company has completed its listing at an issue price of 83 dollars, and the numbers for the fourth quarter of 2026 have not been published. So this case has no outcome for the business yet. It can only say which judgments have evidence behind them.

| Judgment | Based on | How reliable |
| --- | --- | --- |
| The net loss is far larger than the operating loss mainly because the fair value of the notes rose | Income statement and the company’s explanation | There is evidence |
| This loss used no cash | Cash flow statement | There is evidence |
| The operating loss narrowed because revenue grew faster than the cost of compute | Third quarter: revenue up 1,127% year on year, cost of compute up 382% (page 142) | There is evidence, only about the past |
| The company can stay profitable in the future | No evidence. The company states that it may not, and that margins may fall when new compute comes into use | Unknown |

This item will not disappear at once after the listing either. Amazon’s shareholding is limited to 12%. Notes above this limit cannot be converted and stay on the books (pages 172 to 173). Until they are converted or repaid, a rising share price brings a loss and a falling one brings a gain (page 153). Neither number has anything to do with the main business.

## What does not carry over

- Growth this fast, funding on this scale, and cloud platforms that are shareholders, suppliers and sales channels at once are all rare
- The company chose to record the notes as a whole at fair value. With another method the income statement would look different; the dilution of the existing shareholders would be the same
- No cash paid does not mean no price. The existing shareholders bear it: the same company has to be divided among more shares
- The large loss here comes from a higher valuation. If another company’s net loss is far larger than its operating loss, the reason may be interest, failed investments, or equipment and other assets that are no longer worth what the books say, and the conclusion of this case cannot be copied

## Questions

First calculate and write down your own decision, then look at the answers.

1. **Only the first half**: in the first half of 2026, revenue was 16.286 billion dollars, the operating loss 693 million, interest income 1.111 billion, the change in fair value −72.388 billion, other items −8.757 billion and income tax 21 million. What was the net loss? What share of it was the change in fair value? How would you explain it to your partner in one sentence?
2. **A small company’s convertible loan**: a company has 100,000 shares. An investor lends it 100,000 euros, with the agreement that the loan can be exchanged for shares at 10 euros each. Two years later another investor is willing to invest at 50 euros a share. How many shares does the lender get, and what are they worth? If no price had been agreed at the time and the exchange were made at 50 euros, what would the numbers be? Who bears the difference?
3. **A three-year commitment**: your company uses servers for 10,000 euros a month and pays by usage. The supplier offers a three-year contract at a fixed 7,000 euros a month. Your own revenue also depends on how much customers use. Do you sign?

### Answers

1. **A net loss of 80.748 billion dollars, 90% of it from the change in fair value**. In millions: −693 + 1,111 − 72,388 − 8,757 − 21 = −80,748. You could say: “The main business lost 693 million, 4% of revenue. The rest comes from valuing early loans again at today’s valuation. No cash was paid, and the price is that more shares have to be given away later.”
2. **10,000 shares, worth 500,000 euros; at 50 euros only 2,000 shares**. The existing shareholders bear the difference: their share falls from 100% to 90.9%, and at 50 euros to 98.0%. This loss does not necessarily appear in a small company’s books, but the shares are given away all the same. Before you sign a convertible loan, work out how many shares you would have to give if the company became worth 5 times as much, see [+@sec-p-financing].
3. **Sign only if usage is steady**. Over three years you commit to 252,000 euros in all. As soon as actual usage in a month is below 70% of today’s, the fixed contract costs more than paying by usage. First look at the lowest usage of the last 12 months. You could sign a fixed contract only for that lowest amount and go on paying by usage for the rest. Then, when demand falls, spending can fall with it.
