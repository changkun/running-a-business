---
status: done
synopsis: "Use three months of bills and customer lists to work out five numbers for your own company and its break-even number of customers, deal with the doubtful items, and decide whether to spend more, the same or less on winning customers."
---
# Working Out Unit Economics and Break-Even {#sec-p-unit}

At the end of this chapter you will have five numbers, a break-even number of customers and a conclusion in one sentence: whether to spend more, the same or less on winning customers. The five numbers are the monthly gross margin per customer, the cost of a new customer, monthly churn, the customer lifetime value and the payback time. Where they come from is in [+@sec-unit].

The first time, most of the work is finding the bills and checking the list of customers. After that, do it again every quarter; it goes much faster. If you have no paying customers yet, do [+@sec-p-positioning] and [+@sec-p-sales] first.

## What you need

- Everything spent in the last three months, best taken straight from the journal, see [+@sec-p-books]
- The list of paying customers for each month, including those who have left, with the dates on which they started and left
- The channel each new customer came through
- The price each customer really pays, not the price on the price list
- The cash balance now

If you have never kept a list of the customers who left, start today. This list cannot be put together later.

## Steps

1. **Choose the unit**. It is usually one paying customer. How companies that charge by the order, the hour or the product choose theirs is in [+@sec-t-industries]. Once chosen, count every number by it.
2. **Sort every item of spending**. Use the table of costs below; every item needs a place.
3. **Calculate the five numbers**. Use the table of formulas.
4. **Deal with the doubtful items**, for example the owner’s own time.
5. **Calculate each channel separately, and then what the last customers added cost**.
6. **Calculate the worst case**.
7. **Calculate the break-even number of customers**.
8. **Compare with the section on how to judge, and write down the conclusion and the date of the next calculation**.

### Table of costs

| Cost | Kind | Reason |
| --- | --- | --- |
| Servers, model calls, payment fees | Variable cost | Rises with the number of customers and usage |
| Customer support | Usually variable cost | Beyond a certain number of customers you have to add staff |
| Advertising, salaries for sales, sales commissions | Cost of a new customer | Spent in order to win new customers |
| Free trials and setting customers up | Cost of a new customer | Spent before the customer pays, or to get them started |
| Salaries for research and development (R&D), office, accountant | Fixed cost | Does not rise with one more customer |

If an item does two things at once, divide it by time. If an employee spends 60% of their time on support and 40% on sales, for example, divide the salary 60 to 40 as well.

### Table of formulas

| Number | Formula | Data needed |
| --- | --- | --- |
| Monthly gross margin per customer | Monthly price − monthly variable cost | Prices really received, variable cost |
| Cost of a new customer (customer acquisition cost) | Everything spent on winning customers ÷ new paying customers in the same period | Spending on winning customers, list of new customers |
| Monthly churn | Customers lost in the month ÷ customers at the start of the month | List of paying customers for each month |
| Customer lifetime value | Monthly gross margin per customer ÷ monthly churn | Two of the numbers above |
| Payback time | Cost of a new customer ÷ monthly gross margin per customer | Two of the numbers above. To count churn, use the sliders in the figure |

## A worked example

The invented subscription software company has 100 customers; its background is in [+@sec-c-subscription]. The calculation here starts from its books for March, whose journal is in [+@sec-p-books].

### Sorting every item

| Spending in March | Amount (€) | Kind | Note |
| --- | --- | --- | --- |
| Cloud services and model usage | 2,800 | Variable | The bill only arrived in April, but it was used in March |
| Fees of the payment platform | 200 | Variable |  |
| Content 2,000, advertising 3,600 | 5,600 | New customers |  |
| R&D salaries | 12,000 | Fixed |  |
| Administration salaries | 3,000 | Fixed |  |
| Rent and office software | 4,500 | Fixed |  |
| Accounting firm | 400 | Fixed |  |
| Two computers | 100 | Fixed | 3,600 euros were paid; they last three years, so only 1/36 counts per month |

The three kinds add up to 3,000 euros of variable cost, 5,600 euros for new customers and 20,000 euros of fixed cost.

In March the company also paid the cloud bill for February, 2,600 euros. It belongs to February and is not counted. With the computers it is the other way around: all the money went out in March, and the cost has to be spread over three years. To judge whether a customer is worth having, look at the month in which something was used. To judge whether the cash is enough, look at the day on which it is paid, see [+@sec-p-cash].

### The five numbers

In the first quarter the company spent 5,600 euros a month on winning customers, 16,800 euros in all, and won 30 new customers. At the start of March it had 100 customers. During the month 5 of them left and 5 new ones came, so at the end of March there were 100 again. Customers do not come evenly: the other 25 came in the first two months. Looking only at March, a new customer costs 1,120 euros; looking only at the first two months, less than 450. That is why the cost of a new customer is calculated over the entire quarter. Before March the company did not keep a list of the customers who left, so there is only one month of data for churn.

| Number | Calculation | Result |
| --- | --- | --- |
| Monthly gross margin per customer | 100 − 3,000 ÷ 100 | €70 |
| Cost of a new customer | 16,800 ÷ 30 | €560 |
| Monthly churn | 5 ÷ 100 | 5% |
| Customer lifetime value | 70 ÷ 5% | €1,400, 2.5 times the cost of a new customer |
| Payback time | 560 ÷ 70 | 8 months, or about 10 months with churn |

Then work out critical churn: 70 ÷ 560 = 12.5%. If a larger share of customers than this leaves each month, winning customers loses money.

### Doubtful items

The 560 euros leave something out: the owner personally spends about 40 hours a month on demonstrations and follow-up. No salary is paid for this time, but it cannot be used for anything else either. At 50 euros an hour, that is 6,000 euros a quarter.

cost of a new customer = (16,800 + 6,000) ÷ 30 = 760 euros. The lifetime value is only 1.8 times that, and with churn it takes 15 months to come back.

Both numbers are useful:

- **560 euros** for the cash forecast, because the owner’s time does not have to be paid for
- **760 euros** for deciding whether this channel can be expanded. When someone is hired to take over from the owner, this money will really have to be paid

Other common items are handled like this:

| Item | How to handle it |
| --- | --- |
| Customers who prepay a year | Divide the annual fee by 12 and use it as the monthly price |
| Customers with a discount | Use the price they really pay. Use the new price once the offer has ended |
| Customers who use it for free | Do not count them as paying customers; what it costs to serve them goes into the cost of a new customer |
| Refunds | Take them off the revenue of the month |
| Customers who pause their payments | Set a rule beforehand, for example that 30 days without payment count as leaving, and apply it every month |
| Customers who leave and come back | Count them as lost when they leave and as new when they return, and mark them |

Which rule you choose matters less than always using the same one. If the rule changes along the way, a change in churn means nothing.

### By channel, and then the last customers added

In the first quarter, content cost 6,000 euros and brought 20 customers, 300 euros each. Advertising cost 10,800 euros and brought 10, at 1,080 euros each. The average of 560 euros mixes two channels that are very different.

The spending on advertising had also just been raised. Suppose that in the quarter before, advertising cost 6,000 euros and brought 8 customers:

| Advertising | Spending (€) | New customers | Each (€) |
| --- | --- | --- | --- |
| Quarter before | 6,000 | 8 | 750 |
| First quarter | 10,800 | 10 | 1,080 |
| What was added | 4,800 | 2 | 2,400 |

The additional 4,800 euros brought only 2 more customers, at 2,400 euros each, more than the 1,400 euros that a customer can bring. Both 8 and 10 are small numbers, and the difference may be chance, so this does not show that advertising does not work. It is enough to show one thing: there is no reason now to spend more on advertising.

### The worst case

With few customers, the churn you calculate may be far from the true value. If 5 of 100 customers leave, the 95% confidence interval for true churn is about 1.6% to 11.3%, see [+@sec-uncertainty]. Calculate once more with the unfavorable end: 70 ÷ 11.3% = 620 euros, only a little more than 560 euros and less than the 760 euros that include the owner’s time.

So the present data does not make it certain that this company’s customers are worth paying for. How long until it becomes clear? With the same 5%, a total of 300 “customer months” (one customer for one month counts as one) gives an interval of 2.8% to 8.1%, and a total of 1,000 gives 3.7% to 6.5%. If the company goes on winning 10 new customers a month, the average of last quarter, it will have about 110 customers on average over the coming months, and this takes about 3 months and 9 months.

### The break-even number of customers

Without churn: monthly fixed cost ÷ monthly gross margin per customer = 20,000 ÷ 70 = 286.

Customers leave, and money has to be spent every month to replace them. The replacement cost that each customer carries per month is, on average, monthly churn × cost of a new customer, or 5% × 560 = 28 euros. First take it off the gross margin per customer:

break-even number of customers with churn = monthly fixed cost ÷ (monthly gross margin per customer − monthly churn × cost of a new customer) = 20,000 ÷ 42 = 477

The company now has 100.

### Writing down the conclusion

> April 5, 2027. We do not spend more on winning customers. Content continues as it is, advertising is not increased, and by July 5 we decide whether to stop it. Reasons: a customer from content costs 300 euros, from advertising 1,080 euros, and the last ones added about 2,400 euros each; a customer brings 1,400 euros at 5% churn and only 620 euros in the worst case. From now on we record every month which customers leave, grouped by the month they signed up. Next calculation: July 5.

The conclusion holds four things: what to do, which numbers it rests on, what is uncertain, and on which day to look again.

### Try it with the sliders

Put in your own five numbers and see which change shortens the payback time most.

```{figure}
//| figure: unit-calculator
//| label: fig-unit-calculator
//| fig-cap: "Gross margin so far per customer on average, in euros. The curve gets flatter and flatter because customers leave month by month. The dashed line is the cost of a new customer, and the dot is the payback time with churn counted. The sliders change the price, the variable cost, churn, the cost of a new customer and the fixed cost."
```

## How to judge

Two rules of thumb are in common use: the lifetime value should be at least 3 times the cost of a new customer, and the cost of a new customer should be back within 12 months. The earliest source that can be found is the blog of the investor David Skok ([original post](https://www.forentrepreneurs.com/startup-killer/)). He published no data. The reason he gives for the 12 months is that a company with a slower payback needs too much capital to grow. Payback time depends strongly on the size of the contract ([Benchmarkit survey, 2025](https://www.benchmarkit.ai/2025benchmarks)), so a company that sells to large businesses and one that sells to small ones cannot use the same standard.

A rule of thumb is only a starting point, and you also have to compare with your own cash. Months of cash (also called the runway) = cash balance ÷ net cash paid out per month. The company in the example has 130,000 euros. With the loss of March, it pays out 18,600 euros net a month, and the cash lasts about 7 months. If it changes to 20 new customers a month, it pays out 23,150 euros net in the first month, and the cash lasts only about 5.6 months, see [+@sec-p-cash]. Payback times in the table below count churn.

| Situation | What to do first |
| --- | --- |
| Lifetime value below the cost of a new customer | Stop paying for new customers, check churn and pricing |
| 1 to 3 times | Keep spending under control, and first improve one of churn, gross margin or the cost of a new customer |
| More than 3 times, payback time shorter than the months of cash | Increase spending step by step, and after each increase calculate what the last customers added cost |
| More than 3 times, payback time longer than the months of cash | Solve the cash problem first, for example by charging annually or raising money |

The example, at 2.5 times, belongs to the second row. To see which of the three to improve, change each of them a little and compare:

| Change, everything else unchanged | Lifetime value as a multiple of the cost of a new customer | Payback with churn (months) |
| --- | --- | --- |
| Now | 2.5 | 10.0 |
| Price 10% higher, 110 euros | 2.9 | 8.4 |
| Cost of a new customer 10% lower, 504 euros | 2.8 | 8.7 |
| Monthly churn 10% lower, 4.5% | 2.8 | 9.7 |

For the same change of 10%, the price does most, because the variable cost does not rise with it. But a higher price may make some customers leave, so test it first in the way shown in [+@sec-p-pricing].

## How often to do it again

- **Every month**: bring the list of customers up to date and calculate churn
- **Every quarter**: calculate the five numbers and every channel again
- **At once**: when a price or an important supplier has changed, or one month after a new channel has started

Keep the results in the same table each time. The most reliable thing to compare a number with is your own number from the quarter before.

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Using revenue in place of gross margin | The lifetime value is too high | Take off the variable cost first |
| Counting only advertising as the cost of a new customer | The cost of a new customer is too low | Include salaries for sales, commissions, tools and your own time |
| Looking only at the average | You cannot see which channel loses money, or whether the money added was of any use | Calculate by channel, and then the last customers added |
| Estimating churn from very little data | The same data can support opposite decisions | Use data from many months, and calculate the worst case |
| Using the prices on the price list | The gross margin is too high | Use the prices really agreed |
| Treating the day of payment as the month a cost belongs to | Some months look profitable and others look like losses | Sort by the month in which something was used |
| Thinking that positive unit economics means the company will make a profit | Fixed cost is overlooked | Calculate the break-even number of customers as well |

## Decision exercises

First write down your own calculation and decision, then look at the answers.

1. **Sorting**: a software company has 200 customers who pay 80 euros a month. Cloud services cost 14 euros a month per customer. Last quarter it also spent 9,000 euros on advertising, 12,000 euros on the salary and social contributions of a salesperson, 3,000 euros on a trade show and 6,000 euros on a part-time support employee. It won 40 new customers in the quarter. What are the monthly gross margin per customer and the cost of a new customer?
2. **More money or not**: a company spent 6,000 euros last quarter and won 12 customers. This quarter it spent 10,000 euros and won 16. The monthly gross margin per customer is 50 euros, monthly churn is 4%, and the cash lasts 14 months. How much should it spend next quarter?
3. **Enough data or not**: a company has 40 customers and lost 1 last month. The monthly gross margin per customer is 60 euros, and a new customer costs 700 euros. The owner has calculated a lifetime value of 2,400 euros, 3.4 times the cost of a new customer, and wants to double the spending on advertising. What do you answer?

### Answers

1. **56 euros and 600 euros**. Support costs 2,000 euros a month, shared by 200 customers, 10 euros each, so the gross margin is 80 − 14 − 10 = 56 euros. Spending on winning customers is 9,000 + 12,000 + 3,000 = 24,000 euros, and divided by 40 it is 600 euros. Counting only advertising gives 225 euros, less than half of the true number.
2. **Back to about 6,000 euros**. The average customer costs 625 euros, and with a lifetime value of 1,250 euros that is exactly 2 times. But the additional 4,000 euros brought only 4 customers, at 1,000 euros each. These 4 also bring a small gain in the end, but with churn it takes 39 months to come back, and the cash lasts only 14 months. At 6,000 euros each customer costs 500 euros, which is back after about 12.5 months.
3. **Do not double it yet**. With 1 of 40 customers lost, the 95% confidence interval is about 0.1% to 13.2%. At 13.2%, the lifetime value is about 455 euros, less than the cost of a new customer. This data supports doubling just as well as stopping. Keep the spending as it is, record for another three to six months, and find out why that one customer left.

## Your own numbers

First sort the spending:

| Spending | Amount per month | Variable, new customers or fixed | Note |
| --- | --- | --- | --- |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

Then calculate:

| Number | My result | Period covered | Source of the data |
| --- | --- | --- | --- |
| Monthly gross margin per customer |  |  |  |
| Cost of a new customer, without my own time |  |  |  |
| Cost of a new customer, with my own time |  |  |  |
| Monthly churn, and its 95% confidence interval |  |  |  |
| Customer lifetime value, and the worst case |  |  |  |
| Payback time |  |  |  |
| Critical churn |  |  |  |
| Break-even number of customers, without and with churn |  |  |  |
| Months of cash |  |  |  |

Each channel:

| Channel | Spending | New customers | Each customer | What was added since last quarter, each customer |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |

**Done when**: you can write one sentence that says whether to spend more, the same or less on winning customers, which number this rests on, and on which day you will calculate again.
