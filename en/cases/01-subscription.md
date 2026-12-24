---
status: done
synopsis: "Why a company that earns back what every customer cost to win runs out of cash in month 7, and which of four plans it should choose."
---
# Twelve Months of a Subscription Software Company {#sec-c-subscription}

This is an invented company. On average, each of its customers pays back what it cost to win them. But if it wins 20 new customers a month, it runs out of cash in month 7.

## Background and numbers

The company sells subscription software to small businesses. Revenue and costs are all received and paid in the same month, and tax is left out.

| Item | Number |
| --- | --- |
| Customers | 100 |
| Cash | €130,000 |
| Monthly price | €100 |
| Monthly variable cost per customer | €30 |
| Monthly fixed cost | €20,000 |
| Spent on winning customers last quarter, and new customers | €16,800, 30 customers |
| Customers lost last month | 5 |

## The decision

The company has to choose one of four plans: stop acquiring customers; acquire 20 new customers a month; acquire and raise the price; acquire, raise the price and hire.

## Principles used

- @sec-unit: whether each customer pays back the cost of winning them, see [+@sec-unit]
- @sec-fixed: how many customers it takes to cover the fixed cost
- @sec-cash: whether the cash lasts until the company makes a profit
- @sec-uncertainty: whether the conclusions are reliable when there are very few data

The steps of the calculation are in [+@sec-p-unit].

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

| Plan | Customers in month 12 | Profit in month 12 (€) | First profit | Most additional money needed (€) | Monthly profit once steady (€) |
| --- | --- | --- | --- | --- | --- |
| Stop acquiring | 54 | −16,200 | Never | Keeps rising | −20,000 |
| 20 new customers a month | 238 | −14,500 | Never | Keeps rising | −3,200 |
| Acquire and raise the price | 233 | −10,200 | Month 35 | 148,000 | 4,800 |
| Acquire, raise the price and hire | 324 | −15,500 | Month 24 | 205,000 | 18,400 |

- **At the old price, winning customers alone does not lead to a profit**. With 20 new customers a month and a churn of 5%, the number of customers finally settles at 400, below the 477 needed to break even.
- **None of the plans reaches a profit with the cash the company has**. Of the two plans that can make a profit, raising the price needs less additional money, and hiring brings more profit in the long run.
- **The decision depends on how much money can be raised**. The 148,000 and 205,000 euros in the table only keep cash from falling below zero in the lowest month. If 40,000 euros are to be kept at all times, 188,000 and 245,000 euros are needed, and for a loan, interest and principal come on top; the calculation is in [+@sec-p-financing]. If this money cannot be raised, first cut the fixed cost or lower churn, and only then think about winning more customers.

## What does not carry over

- The calculation assumes that the cost of a new customer stays the same. In reality it usually rises when a company tries to win more customers, and the result of the plan with hiring gets worse
- The calculation assumes that monthly churn stays the same. For a company that loses many new customers early, the result will be different
- Revenue and costs are all received and paid in the same month. If customers have payment terms, the cash is used up sooner
- The numbers are invented and cannot be taken as a standard for the industry

## Questions

First calculate and write down your own decision, then look at the answers.

1. **Raising the price**: the price goes from 100 to 120 euros, the variable cost stays the same, and monthly churn is expected to rise from 5% to 6%. Should the price be raised?
2. **Dividing the budget**: you have a budget of 10,800 euros for winning customers and can put it into content or into advertising. Which one?
3. **One or the other**: for the same money, you can lower monthly churn from 5% to 4%, or lower the cost of a new customer from 560 to 450 euros. The company wins 20 new customers a month. Which do you choose?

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
