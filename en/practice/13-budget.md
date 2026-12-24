---
status: done
synopsis: "Build a budget from customers, price and spending, split the monthly gap between actual and budget into quantity, price and cost, and write down the cause of the three largest items and what to do about them."
---
# Budget and Variance {#sec-p-budget}

A budget is a plan written in numbers: how many customers you intend to have next month and next quarter, how much you will spend, and how much will be left. At the end of this chapter you will have a budget table, and the cause of last month’s three largest variances with what to do about each.

It rests on two principles: fixed cost does not change with the number of customers, so a small change in revenue becomes a large change in profit ([+@sec-fixed]); and the numbers of a single month are affected by chance, so not every variance calls for action ([+@sec-uncertainty]).

A budget answers “will we make a profit, and where are we off?” A cash forecast answers “on which day will we be unable to pay?” You need both. The cash forecast is in [+@sec-p-cash].

## What you need

- The income statements of the last 3 to 12 months, from [+@sec-p-books]
- Price, variable cost per customer, cost of a new customer (customer acquisition cost) and monthly churn, from [+@sec-p-unit]
- Fixed spending already signed for: wages, rent, subscriptions, with the end dates
- Planned changes: hiring, a higher price, new channels, with the month in which they begin
- The cash balance and the floor

## Steps

### Making the budget

1. **Write down the assumptions**. Begin with the quantities that bring revenue and cost, such as customers at the start of the month, new customers, churn and price. All amounts are calculated from these
2. **Calculate revenue and variable cost**. Customers × price, customers × variable cost per customer
3. **Enter the fixed cost**. List it item by item, and do not write a single total. Name a person responsible for each item
4. **Enter the spending on new customers and the planned changes**
5. **Calculate the profit of each month, then check the cash**. A budget in which cash falls below the floor cannot be carried out and has to be done again
6. **Work out a bad case**. For example, only half of the new customers come. Write down at which point you will stop which spending
7. **Make it final and put a date on it**. Do not change it afterwards, or you will not know where you were off

Anything from three months to a year will do. Write the first three months in detail by month; the later part can be rougher. Small companies change fast, and it is best to redo the later part every quarter.

### Comparing every month

8. **Within five days of finishing the books for the month, enter the actual numbers**
9. **Calculate the variances and sort them by their effect on profit**
10. **Split each of the three largest into quantity and price**
11. **Write three sentences for each**: what happened, whether it will continue, and what will be done, by whom and by which day
12. **Update the forecast for the year**, but keep the original budget

Keep the budget and the forecast apart. The budget is the original plan, and once set it is not changed. The forecast estimates, from what is known now, how the year will end, and it changes every month. A company that keeps only one version and changes it whenever it likes always has small variances and never learns anything.

## The formulas needed

variance = actual − budget

For revenue and profit a positive variance is good, for costs it is bad. To avoid confusion, all variance tables in this chapter show the effect on profit: a positive number raises profit, a negative one lowers it.

An amount is usually a quantity times a price, so its variance can be split into two parts:

- **Quantity variance** = (actual quantity − budgeted quantity) × budgeted price
- **Price variance** = (actual price − budgeted price) × actual quantity

The two parts add up exactly to the total variance. Costs are split in the same way and the sign is then changed, because spending more lowers profit.

A change in the number of customers affects both revenue and variable cost. Taking the two together, customer variance = (actual customers − budgeted customers) × budgeted gross margin per customer.

## A worked example

The invented subscription software company now has 100 customers, a price of 100 euros a month, a variable cost of 30 euros per customer, a monthly churn of 5%, a cost of 560 euros for a new customer, and a fixed cost of 20,000 euros a month, of which 12,000 euros are for research and development (R&D) and 8,000 euros for administration. The background is in [+@sec-c-subscription].

### The budget for one quarter

The plan is to win 20 new customers a month. At the end of month 1 there are 100 × 95% + 20 = 115 customers, and so on for the later months. New customers pay in the month they join.

| Item (€) | Month 1 | Month 2 | Month 3 | Total |
| --- | --- | --- | --- | --- |
| Customers at month end | 115 | 129 | 143 |  |
| Revenue | 11,500 | 12,925 | 14,279 | 38,704 |
| Variable cost | 3,450 | 3,878 | 4,284 | 11,611 |
| Spending on new customers | 11,200 | 11,200 | 11,200 | 33,600 |
| R&D | 12,000 | 12,000 | 12,000 | 36,000 |
| Administration | 8,000 | 8,000 | 8,000 | 24,000 |
| Profit | −23,150 | −22,153 | −21,205 | −66,507 |

Amounts are rounded to the euro, so some rows are off by 1 euro when added up. This company receives and pays everything in the same month, so cash falls from 130,000 to 63,493 euros, the same as in the table for 13 weeks in [+@sec-p-cash]. Its floor is 40,000 euros. The budget can be carried out for the first three months, but in month 5 cash falls below the floor. So the budget has to say that before the end of month 2 the company decides whether to raise the price and how to obtain money.

### The actual result of month 1

Suppose that month 1 does not go as planned: there are fewer new customers, and each costs more than planned.

| Item | Budget | Actual | Effect on profit (€) |
| --- | --- | --- | --- |
| New customers | 20 | 16 |  |
| Customers lost | 5 | 4 |  |
| Customers at month end | 115 | 112 |  |
| Average price agreed (€) | 100 | 96 |  |
| Variable cost per customer (€) | 30 | 33 |  |
| Revenue (€) | 11,500 | 10,752 | −748 |
| Variable cost (€) | 3,450 | 3,696 | −246 |
| Spending on new customers (€) | 11,200 | 12,000 | −800 |
| R&D (€) | 12,000 | 12,000 | 0 |
| Administration (€) | 8,000 | 8,600 | −600 |
| Profit (€) | −23,150 | −25,544 | −2,394 |

The company loses 2,394 euros more than budgeted. In this table, the largest item is the spending on new customers, 800 euros or 7% over budget, which does not look serious.

### Splitting the variance

| Cause | Calculation | Effect on profit (€) |
| --- | --- | --- |
| 3 customers fewer | (112 − 115) × 70 | −210 |
| Price agreed 4 euros lower | (96 − 100) × 112 | −448 |
| Variable cost per customer 3 euros higher | −(33 − 30) × 112 | −336 |
| 4 new customers fewer, less spent on winning them | (20 − 16) × 560 | +2,240 |
| Each new customer cost 190 euros more | −(750 − 560) × 16 | −3,040 |
| Administration 600 euros higher | −(8,600 − 8,000) | −600 |
| Total |  | −2,394 |

```{figure}
//| figure: budget-causes
//| label: fig-budget-causes
//| fig-cap: "From the budgeted to the actual profit, in euros. Each bar is one cause. A bar to the left lowers profit, and a bar to the right raises it. Switch to the view by line to compare the two. Fictional numbers."
```

The 12,000 euros brought only 16 new customers, at 750 euros each, one third more than the 560 euros in the budget. The total does not show this, because with fewer new customers the company should have spent 2,240 euros less, and the two largely cancel out. The positive 2,240 euros is not good news either; it comes from missing the target.

The three largest unfavorable variances are the cost per new customer, administration and the price agreed.

### Which variances call for action

First tell chance from a lasting change.

**A variance in quantity may be chance**. Even if the company wins 20 new customers a month on average, the probability of getting only 16 or fewer in a given month is about 22%. This number assumes that customers arrive independently of each other and that the monthly number varies at random by a Poisson distribution. Whether 4 or 5 customers leave says even less. For numbers of this kind, look at three months in a row and do not change what you do because of one.

**A variance in price or unit cost usually has a particular cause**. The price agreed is lower because someone approved a discount. The variable cost is higher because usage or a supplier’s price has changed. A look at the bills tells you, and there is no need to wait three months.

**Then ask whether it will continue**. 600 euros that occur only once are 600 euros for the year. 600 euros every month are 7,200 euros for the year. If nothing is done about the price agreed and the variable cost, there are 448 + 336 = 784 euros less every month, and the more customers there are, the more is missing.

| Variance | Cause found | Will it continue | What to do |
| --- | --- | --- | --- |
| Cost per new customer +190 euros | Costs in the advertising channel have risen; the content channel is unchanged | Yes, unless the spending changes | Calculate each channel separately. Stop half of the advertising first, move the money to content, and look again after two weeks |
| Administration +600 euros | A one-time lawyer’s fee for reviewing the contract template | No | No action. Include costs like this in future budgets |
| Price agreed −4 euros | 28 customers have a promotional discount of 16 euros with no end date | Yes | Give no more new discounts, and agree with these customers on a date for returning to the full price. Settle who can approve discounts, see [+@sec-p-pricing] |
| Variable cost per customer +3 euros | A few customers have very high usage | Yes | Find the 10 customers with the highest usage, and set a cap or charge separately |

The fourth item is not large but is still worth dealing with, because it grows with the number of customers. With 400 customers, 3 euros more for each is 1,200 euros a month.

The cost per new customer also has to affect your judgment beyond this month. By the actual numbers, the monthly gross margin per customer is 96 − 33 = 63 euros and the cost of a new customer 750 euros. A customer stays 20 months on average and brings a gross margin of 63 ÷ 5% = 1,260 euros in all, which is the customer lifetime value. That is only 1.7 times the cost of a new customer, less than the 2.5 times in the budget. If next month is the same, bring the spending under control first, see [+@sec-p-unit].

## What to do about each kind of variance

| Kind | What to look into first | Usual remedies |
| --- | --- | --- |
| Quantity too low | Which channel and which stage has fallen, and for how many months in a row | Change the list, the channel or the sales process, see [+@sec-p-sales] |
| Too many customers leave | Which group of customers, and why they left | See [+@sec-p-retention] |
| Price too low | Who approved the discounts, and whether the mix of plans has changed | Set a limit for discounts and who approves them |
| Unit cost too high | Whether the supplier raised the price or usage has grown | Negotiate, set a cap, change the supplier, see [+@sec-p-suppliers] |
| Fixed cost too high | Whether it is a one-time cost or comes every month, and who signed | Cancel it, put it off, or admit that the plan was wrong |
| Timing | Whether it has only moved a month forward or back | No action; check next month whether it cancels out |

Ask for the cause of favorable variances too. If R&D spent 3,000 euros less, it may be a saving. It may also be that someone who should have been hired has not been found, and the product will be three months late.

## How to judge

Write down in advance how large a variance has to be before it needs an explanation. Otherwise you will spend a lot of time every month discussing small things. A small company can begin with the standard below and adjust it to its own size. It is a starting point suggested by this book, and there is no accepted standard.

- **Must be explained**: the amount is more than 2% of monthly fixed cost and more than 5% of the budget for that item. For the company in the example, that is 400 euros
- **Must be acted on**: the same item is unfavorable three months in a row, or at the present rate it will take cash below the floor earlier
- **Only recorded**: all other variances

In the example, the totals for revenue, spending on new customers and administration are all above this line. The effect of the price agreed is 448 euros, or 3.9% of budgeted revenue, and by itself does not reach 5%. But once it is split off, a clear cause can be seen, so it is dealt with all the same. The standard decides where to begin looking. It cannot replace judgment.

Who may spend money has to be in the budget as well. For example, the person responsible can decide freely within their own budget, and any single payment above 500 euros needs the owner’s approval. The rules are in [+@sec-p-delegation].

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Taking last year’s numbers plus 10% as the budget | You cannot say where the numbers come from, so you cannot find the causes | Calculate from customers and price |
| A budget with only one total | Nobody is responsible for a variance | List it item by item, with a person responsible for each |
| Looking only at totals without splitting quantity and price | Two opposite problems cancel out | Split each of the three largest |
| Revenue is lower, and variable cost is still compared with the original budget | Variable cost seems well controlled when it is not | Work out again, with the actual number of customers, what should have been spent |
| Changing the budget every month | You cannot see how far you have moved from it | Leave the budget alone and make a separate forecast |
| Spending what is left of the budget at the end of the year | You buy things you do not need | Money not spent stays in the company; next year, begin with what is needed |
| Judging people by budget variances | People leave themselves room when the budget is made | Ask for the cause first, then see whether they can control this item |

An example for the fourth row: with only 112 actual customers, at the budgeted cost per customer the company should have spent 112 × 30 = 3,360 euros. It spent 3,696 euros, 336 euros more. A direct comparison with the original budget of 3,450 euros shows only 246 euros more.

## Decision exercises

1. **Split a variance**: a furniture shop budgeted to sell 200 pieces this month at 50 euros each, with a purchase cost of 30 euros. It sold 220 pieces at 46 euros each, with a purchase cost of 31 euros. Is the gross margin above or below budget? Split it into quantity, price and cost, and explain what happened.
2. **Money not spent**: the R&D budget is 12,000 euros a month, and 7,000 euros were spent. The person responsible says that 5,000 euros have been saved. What do you ask?
3. **Change the plan or not**: in month 1 the subscription software company won only 12 new customers, with 20 in the budget. Should it change the channel at once?

### Answers

1. **The gross margin is 700 euros lower**. Budget 200 × 20 = 4,000 euros, actual 220 × 15 = 3,300 euros. The quantity variance is +20 × 20 = +400 euros, the price variance −4 × 220 = −880 euros, the cost variance −1 × 220 = −220 euros, −700 euros in all. The lower price brought more sales, but the 20 additional pieces do not make up for the 4 euros less on every piece. The shop should go back to the old price or lower it only for certain goods, and ask the supplier why the cost went up.
2. **First ask whether the work was done**. An engineer may have left and not been replaced yet, or the bill of a contractor may be late and will come next month. It is a saving only if the work was finished as planned. If it was not, the product’s dates and the forecast for the year have to be updated.
3. **Find the cause first, and do not go by this one number alone**. By the same method as in the text, with an average of 20 a month, the probability of winning 12 or fewer in a given month is about 4%, so it is most likely not chance. But the advertising may have stopped for a week, or the salesperson may have been ill. First see how many are missing in each channel, then look at the number of contacts, interviews and quotes. Change the step where they went missing.

## Your own numbers

The budget table:

| Item | Month 1 | Month 2 | Month 3 | Person responsible |
| --- | --- | --- | --- | --- |
| Customers at month end |  |  |  |  |
| Revenue |  |  |  |  |
| Variable cost |  |  |  |  |
| Spending on new customers |  |  |  |  |
| Fixed cost, item by item |  |  |  |  |
| Profit |  |  |  |  |
| Cash at month end |  |  |  |  |

The three largest variances:

| Variance and amount | Quantity or price | Cause | Will it continue | What to do, who, by which day |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

**Done when**: you have a budget table for the next three months, with a person responsible for every item of cost. You can name the causes of last month’s three largest variances, and for each one that will continue you have written down who is responsible and the date it will be done.
