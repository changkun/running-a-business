---
status: done
synopsis: "Why a company that earns back what every customer cost to win runs out of cash in month 7, which of several plans it should choose, and by which day it has to decide."
---
# Twelve Months of a Subscription Software Company {#sec-c-subscription}

This is an invented company. On average, each of its customers pays back what it cost to win them. But if it wins 20 new customers a month, it runs out of cash in month 7.

This case is calculated from beginning to end: first one customer, then the whole company, then several plans month by month, then what happens if the assumptions are wrong, and finally the decision in writing. Other chapters of the book come back to this company again and again.

## Background and numbers

The company sells subscription software to small businesses and has five people. The owner does the selling, and the others do research and development, customer support and administration. Revenue and costs are all received and paid in the same month, and tax is left out.

| Item | Number |
| --- | --- |
| Customers | 100 |
| Cash | €130,000 |
| Monthly price | €100 |
| Monthly variable cost per customer | €30 |
| Monthly fixed cost | €20,000, of which €15,000 is wages |
| Spent on winning customers last quarter, and new customers | €16,800, 30 customers |
| Customers lost last month | 5 |

Fixed cost has to be paid however many customers there are; variable cost rises with the number of customers. How to get these numbers from the bills is in [+@sec-p-unit].

## The decision

The company has to choose one of four plans: stop acquiring customers; acquire 20 new customers a month; acquire and raise the price; acquire, raise the price and hire.

The decision has a deadline. The company has set itself a floor: at least 40,000 euros stay in the account at all times, two months of fixed cost. The calculation below shows that with 20 new customers a month, cash falls below this floor in month 5. Getting money from a bank or an investor takes about three months. So the decision has to be made before the end of month 2.

## Principles used

- @sec-unit: whether each customer pays back the cost of winning them, see [+@sec-unit]
- @sec-fixed: how many customers it takes to cover the fixed cost
- @sec-cash: whether the cash lasts until the company makes a profit
- @sec-uncertainty: whether the conclusions are reliable when there is very little data

## Analysis

### Each customer pays back the cost of winning them

| Number | Calculation | Result |
| --- | --- | --- |
| Monthly gross margin per customer | 100 − 30 | €70 |
| Cost of a new customer (customer acquisition cost) | 16,800 ÷ 30 | €560 |
| Monthly churn | 5 ÷ 100 | 5% |
| Customer lifetime value | 70 ÷ 5% | €1,400, 2.5 times the cost of a new customer |
| Payback time | 560 ÷ 70 | 8 months, or about 10 months with churn |
| Critical churn | 70 ÷ 560 | 12.5% |

The company has no dedicated salesperson at present, so the 560 euros include only what was spent on the channels, and the owner’s own time is not counted either. Once there is a sales salary, it has to be counted in the way shown in [+@sec-p-unit].

### There are not enough customers to cover the fixed cost

- Without churn, breaking even takes 20,000 ÷ 70 = 286 customers
- With churn, each customer has to carry 5% × 560 = 28 euros a month for replacing those who leave. Only 42 euros of gross margin are left, and breaking even takes 477 customers
- The company now has only 100 customers. Without the cost of winning new ones it loses 13,000 euros a month. With the 5,600 euros a month that it spent on this on average last quarter, the loss is 18,600 euros

So two statements are true at the same time: with every further customer the company earns more, and the company as a whole loses money every month.

### Churn changes the conclusion

Only churn changes here; the other numbers stay the same:

| Monthly churn | Average stay (months) | Lifetime value (€) | Multiple of the cost of a new customer |
| --- | --- | --- | --- |
| 2% | 50 | 3,500 | 6.3 |
| 5% | 20 | 1,400 | 2.5 |
| 10% | 10 | 700 | 1.3 |
| 12.5% | 8 | 560 | 1.0 |
| 15% | 6.7 | 467 | 0.8 |

The company has data for only one month. With 5 of 100 customers lost, the 95% confidence interval for true churn is about 1.6% to 11.3%. At 11.3%, the lifetime value is about 620 euros, only 60 euros more than the cost of a new customer, which leaves almost no margin.

### The two channels differ a lot

| Channel | Spending (€) | New customers | Cost of a new customer (€) | Lifetime value as a multiple of it | Payback time without churn (months) |
| --- | --- | --- | --- | --- | --- |
| Content | 6,000 | 20 | 300 | 4.7 | 4.3 |
| Advertising | 10,800 | 10 | 1,080 | 1.3 | 15.4 |
| Total | 16,800 | 30 | 560 | 2.5 | 8.0 |

This assumes that churn is the same in both channels. In a real calculation, churn also has to be counted separately for each channel.

### How to calculate one month

The method is simple, with only five steps for each month. Take month 1 of the plan with 20 new customers a month:

| Step | Calculation | Result |
| --- | --- | --- |
| 1. Customers at month end | 100 × 95% + 20 | 115 |
| 2. Revenue | 115 × 100 | €11,500 |
| 3. Spending | 115 × 30 + 20 × 560 + 20,000 | €34,650 |
| 4. Profit | 11,500 − 34,650 | −€23,150 |
| 5. Cash at month end | 130,000 − 23,150 | €106,850 |

Month 2 starts from 115 customers and 106,850 euros, and the calculation is the same. In a spreadsheet, each row is one month.

### Twelve months worked through

- **Churn**: 5% a month; new customers start paying in the month they join
- **Acquiring**: 20 new customers a month, at 560 euros each
- **Raising the price**: from month 4 the price goes from 100 to 120 euros, and an additional 5% of customers leave in that month
- **Hiring**: from month 4 the company spends 5,000 euros more a month, and from month 6 it wins 35 new customers a month. The 5,000 euros are the full cost of this position to the company; the employee’s salary before tax is lower, see [+@sec-p-hiring]

```{figure}
//| figure: cash-paths
//| label: fig-cash-paths
//| fig-cap: "Cash at month end under the four plans, in thousands of euros. All four lines fall below zero between month 6 and month 9, and the dots mark the month in which cash first falls below zero. The sliders change the starting cash, churn and the cost of a new customer. Invented case, calculated month by month from the assumptions above."
```

## The result

In the table, “once steady” means the time when as many customers arrive as leave each month and the number of customers no longer changes. “Most additional money needed” is how far cash is below zero in its lowest month.

| Plan | Customers in month 12 | Profit in month 12 (€) | First profit | Most additional money needed (€) | Monthly profit once steady (€) |
| --- | --- | --- | --- | --- | --- |
| Stop acquiring | 54 | −16,200 | Never | Keeps rising | −20,000 |
| 20 new customers a month | 238 | −14,500 | Never | Keeps rising | −3,200 |
| Acquire and raise the price | 233 | −10,200 | Month 35 | 148,000 | 4,800 |
| Acquire, raise the price and hire | 324 | −15,500 | Month 24 | 205,000 | 18,400 |

- **At the old price, winning customers alone does not lead to a profit**. With 20 new customers a month and a churn of 5%, the number of customers finally settles at 400, below the 477 needed to break even.
- **None of the plans reaches a profit with the cash the company has**. Of the two plans that can make a profit, raising the price needs less additional money, and hiring brings more profit in the long run.
- **The decision depends on how much money can be raised**. The 148,000 and 205,000 euros in the table only keep cash from falling below zero in the lowest month. If 40,000 euros are to be kept at all times, 188,000 and 245,000 euros are needed, and for a loan, interest and principal come on top; the calculation is in [+@sec-p-financing]. If this money cannot be raised, first cut the fixed cost or lower churn, and only then think about winning more customers.

## What if the assumptions are wrong

### The weakest assumption: twice as many customers at the same price

Last quarter the company won only 10 new customers a month on average. The three plans that go on acquiring all assume 20 a month, still at 560 euros each. Usually each further customer costs more. Step 7 of [+@sec-unit] has an assumed curve: 5,600 euros a month bring 10 customers, and 20 customers take 16,800 euros, 840 euros each on average.

The table compares the monthly profit once steady (€) under three assumptions:

| Plan | Original assumptions | 840 euros per new customer | Monthly churn 7% |
| --- | --- | --- | --- |
| 20 new customers a month | −3,200 | −8,800 | −11,200 |
| Acquire and raise the price | 4,800 | −800 | −5,500 |
| Acquire, raise the price and hire | 18,400 | 8,600 | 400 |

Only one thing changes at a time. The plan that only raises the price no longer makes a profit in either case. The plan with hiring still does, but at 840 euros per customer the most additional money needed rises from 205,000 to 477,000 euros, and at 7% churn to 373,000 euros. The curve only goes up to 23 customers a month. To win 35, each will probably cost more than 840 euros unless the person hired finds a new channel, so the row with hiring may be too optimistic.

### How bad it can get before a plan fails

Ask the question the other way around: how bad do churn or the cost of a new customer have to become before a plan can never make a profit?

| Plan | Monthly churn at most | Cost of a new customer at most (€) |
| --- | --- | --- |
| 20 new customers a month | 4.5% | 400 |
| Acquire and raise the price | 5.8% | 800 |
| Acquire, raise the price and hire | 7.1% | 1,085 |

These are the values at which the profit is zero once things are steady. For raising the price: there are then 20 ÷ churn customers, each with a gross margin of 90 euros, who have to pay for 20,000 euros of fixed cost and 11,200 euros for new customers. So churn = 20 × 90 ÷ 31,200 = 5.8%.

True churn may be anywhere between 1.6% and 11.3%, and all three limits lie within this range. So nobody knows today which plan can succeed. First, churn and the cost of a new customer have to become clear, at the lowest possible expense.

## A fifth plan: first spend 5,000 euros less

None of the four plans touches the present fixed cost. Here is one more: raise the price in month 4, and also spend 5,000 euros less a month from month 4. Wages are 15,000 of the 20,000 euros, so this will mostly mean fewer working hours, or not replacing people who leave.

Cash at month end under three plans (€):

| Month | Raise the price only | Raise the price and hire | Raise the price and save 5,000 |
| --- | --- | --- | --- |
| 3 | 63,493 | 63,493 | 63,493 |
| 5 | 28,956 | 18,956 | 38,956 |
| 7 | −1,277 | −34,095 | 18,723 |
| 12 | −60,688 | −130,241 | −15,688 |
| 20 | −118,315 | −199,647 | −33,315 |
| 24 | −134,225 | −205,242 | −29,225 |
| 36 | −147,486 | −144,282 | 17,514 |

The fifth plan makes its first profit in month 21 and is short by about 33,000 euros at most. With the floor of 40,000 euros, about 73,000 euros have to be ready, about 40% of the 188,000 euros needed for raising the price only. It can bear a churn of 6.9% and a cost of up to 1,050 euros per new customer. Its monthly profit once steady is 9,800 euros, less than the 18,400 euros with hiring.

The 6.9% and the 1,050 euros are the limits at which the plan can still reach a profit. The closer to the limits, the more money it needs, and 73,000 euros are enough only if a new customer still costs 560 euros and churn is still 5%. At 650 euros per new customer the company is short by about 72,000 euros at most, so the money it has ready is almost used up and the floor does not hold. At the 840 euros assumed above, the first profit comes only in month 37, and the company is short by about 184,000 euros at most.

It has a price too. If what is cut happens to be the time spent on improving the product, churn may rise and the advantage is gone.

## The decision in writing

Before the end of month 2, the owner could write down the decision like this:

1. **Raise the price**: 120 euros from month 4. First tell some of the existing customers and see how many leave; how to do this is in [+@sec-p-pricing]
2. **Spend 5,000 euros less a month**: from month 4. Protect the work that gets new customers started, and write down whose hours are reduced
3. **Have 73,000 euros ready**: put in by the owner, or borrowed as a small loan, see [+@sec-p-financing]
4. **Do not hire now**: half a year after the price increase there will be about 1,000 “customer months” in total (one customer for one month counts as one). If about 50 customers have left by then, not counting the additional ones in the month of the increase, the interval for churn will have narrowed to roughly 3.7% to 6.5%. Decide then
5. **When to stop**: if a new customer costs more than 650 euros two months in a row, or churn over three months together is above 6.9% (not counting the additional customers who leave in the month of the increase), stop and work through the plan again

There are three reasons for choosing it. It needs the least money, and one person is most likely to be able to find it. It asks less of churn and of the cost of a new customer than raising the price only. And it does not give up hiring, but puts it off until there is enough data.

If there is already an investor who is willing to put in 250,000 euros and accepts that it may fail, hiring at once is also reasonable. The risk is this: if churn is really above 7.1%, all of this money will be lost in the end.

Once month 1 has passed, the real numbers will almost certainly differ from the calculation. How to compare them and change the plan is in [+@sec-p-budget].

## What does not carry over

- The calculation assumes that the cost of a new customer stays the same. As shown above, at 840 euros each the conclusion changes
- The calculation assumes that monthly churn stays the same. For a company that loses many new customers early, the result will be different, see step 6 of [+@sec-unit]
- Revenue and costs are all received and paid in the same month. If customers pay some time after they receive the invoice, the cash is used up sooner
- Tax is left out. A real company has to include it, see [+@sec-p-tax]
- The numbers are invented and cannot be taken as a standard for the industry

What can be carried away is the method: calculate one customer first, then all customers, then cash month by month, and finally ask how wrong each assumption has to be before the decision changes.

## Questions

First calculate and write down your own decision, then look at the answers.

1. **Raising the price**: the price goes from 100 to 120 euros, the variable cost stays the same, and monthly churn is expected to rise from 5% to 6%. Should the price be raised?
2. **Dividing the budget**: you have a budget of 10,800 euros for winning customers and can put it into content or into advertising. Which one?
3. **One or the other**: for the same money, you can lower monthly churn from 5% to 4%, or lower the cost of a new customer from 560 to 450 euros. The company wins 20 new customers a month. Which do you choose?
4. **No money from outside**: the bank will not lend, and the owner can put in 40,000 euros at most. The price goes up in month 4. How much less does the company have to spend a month from month 4, at least, so that cash never falls below 40,000 euros?
5. **Two kinds of bad news**: the company has chosen the fifth plan. In the first case, an additional 10% of customers leave in the month of the price increase, where the plan has 5%, and churn is 5% again after that. In the second case, nobody leaves because of the increase in that month, but from then on monthly churn is 6% and no longer 5%. Which one is worse?

### Answers

1. **The price can be raised, but watch churn**. The monthly gross margin becomes 90 euros and the lifetime value 1,500 euros, 7% more than before. Payback time falls from 8 months to 6.2 months (without churn). If churn rises above 6.4%, the lifetime value falls below the old 1,400 euros.
2. **Content first**. There a new customer costs 300 euros, in advertising 1,080 euros. Advertising takes 15.4 months to pay back, longer than the cash lasts. Content can bring only a limited number of customers. To judge when to stop, use the cost of the additional customers, and do not look only at the past average.
3. **It depends on cash**. The multiples of the two options are almost the same, both about 3.1, but they take effect at different times:

|  | Lower cost of a new customer | Lower churn |
| --- | --- | --- |
| Additional cash in month 1 (€) | 2,200 | 70 |
| Additional cash in month 12 (€) | 2,200 | about 1,190 |
| Additional cash per month once steady (€) | 2,200 | 7,000 |
| When total cash is higher | The first 40 months | From month 41 |

This company is short of cash and should lower the cost of a new customer first. But if it does only this and the price stays at 100 euros, it still loses 1,000 euros a month once things are steady. Only with churn down to 4% does it make a steady profit of 3,800 euros a month, so churn has to come down later as well. A company with plenty of cash should lower churn first.

4. **About 7,300 euros**. The owner’s 40,000 euros serve as the floor, and the company’s own 130,000 euros have to last until it makes a profit. At 7,000 euros less a month it is still short by about 3,400 euros at most. At 7,300 euros less it is not short, and the first profit comes in month 17. This is more than a third of the fixed cost. Wages are 15,000 euros in total; on average over the four people besides the owner, this means about two people fewer. Whether it can be done depends first on which work can stop.
5. **The second**. In the first case about 7,500 euros more have to be ready, 41,000 euros at most, but the first profit still comes in month 21 and the profit once steady does not change. In the second case the company is short by 53,000 euros at most, makes its first profit only in month 28, and its monthly profit once steady falls from 9,800 to 3,800 euros. A loss that happens once only means that the company has to advance more money. A loss that happens every month changes the final result. So after a price increase, watch churn for several months; looking only at the month of the increase leads to the wrong conclusion.
