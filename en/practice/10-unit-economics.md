---
status: done
synopsis: "Use three months of bills and customer lists to work out five numbers for your own company and its break-even number of customers, and decide whether to spend more, the same or less on winning customers."
---
# Working Out Unit Economics and Break-Even {#sec-p-unit}

At the end of this chapter you will have five numbers, a break-even number of customers and a conclusion in one sentence: whether to spend more, the same or less on winning customers. Where the formulas come from is in [+@sec-unit], and an example with numbers is in [+@sec-c-subscription].

If you have no paying customers yet, do [+@sec-p-positioning] and [+@sec-p-sales] first.

## What you need

- The bills of the last three months, with cloud services, model calls and payment fees
- Everything spent on winning customers in the same period: advertising, salaries for sales, commissions, tools for winning customers
- The list of paying customers for each month, including those who have left
- Monthly fixed cost and the cash balance

## Steps

1. **Choose the unit**. It is usually one paying customer. Once chosen, count every number by it.
2. **Sort the costs**. Use the table of costs below.
3. **Calculate the five numbers**. Use the table of formulas below.
4. **Calculate each channel separately**. An average hides the channels that lose money.
5. **Calculate the worst case**. This is needed above all when there are few customers.
6. **Calculate the break-even number of customers**. Monthly fixed cost ÷ monthly gross margin per customer.
7. **Compare with the section on how to judge and write down the conclusion.**

### Table of costs

| Cost | Kind | Reason |
| --- | --- | --- |
| Servers, model calls, payment fees | Variable cost | Rises with the number of customers and usage |
| Customer support | Usually variable cost | Beyond a certain number of customers you have to add staff |
| Advertising, salaries for sales, sales commissions | Cost of a new customer | Spent in order to win new customers |
| Salaries for research and development (R&D), office, accountant | Fixed cost | Does not rise with one more customer |

### Table of formulas

| Number | Formula | Data needed |
| --- | --- | --- |
| Monthly gross margin per customer | Monthly price − monthly variable cost | Bills, cloud services, payment fees |
| Cost of a new customer (customer acquisition cost) | Everything spent on winning customers ÷ new paying customers in the same period | Advertising, salaries and commissions for sales, tools for winning customers |
| Monthly churn | Customers lost in the month ÷ customers at the start of the month | List of paying customers for each month |
| Customer lifetime value | Monthly gross margin per customer ÷ monthly churn | Two of the numbers above |
| Payback time | Cost of a new customer ÷ monthly gross margin per customer | Two of the numbers above |

### The worst case

With few customers, the churn you calculate may be far from the true value. If 5 of 100 customers leave, the 95% confidence interval for true churn is about 1.6% to 11.3%. Calculate the lifetime value once more with the upper limit. Spend more only if the result is still clearly above the cost of a new customer.

### The break-even number of customers with churn

When customers leave, money has to be spent every month to replace them. The replacement cost that each customer carries per month is, on average, monthly churn × cost of a new customer. First take it off the gross margin per customer, then calculate the break-even number:

break-even number of customers with churn = monthly fixed cost ÷ (monthly gross margin per customer − monthly churn × cost of a new customer)

### Try it with the sliders

The starting numbers in the figure are those of [+@sec-c-subscription]. Put in your own five numbers and see which change shortens the payback time most.

```{figure}
//| figure: unit-calculator
//| label: fig-unit-calculator
//| fig-cap: "Gross margin so far per customer on average, in euros. The curve gets flatter and flatter because customers leave month by month. The dashed line is the cost of a new customer, and the dot is the payback time with churn counted. The sliders change the price, the variable cost, churn, the cost of a new customer and the fixed cost."
```

## How to judge

Two rules of thumb are in common use: the lifetime value should be at least 3 times the cost of a new customer, and the cost of a new customer should be back within 12 months. The earliest source that can be found is the blog of the investor David Skok ([original post](https://www.forentrepreneurs.com/startup-killer/)). He published no data, and the reason he gives for the 12 months is that capital is expensive for startups. Payback time depends strongly on the size of the contract ([Benchmarkit survey, 2025](https://www.benchmarkit.ai/2025benchmarks)), so a company that sells to large businesses and one that sells to small ones cannot use the same standard.

A rule of thumb is only a starting point, and you also have to compare with your own cash. Months of cash (also called the runway) = cash balance ÷ net cash paid out per month. Also work out one more number: critical churn = monthly gross margin per customer ÷ cost of a new customer. When monthly churn is above it, the lifetime value is below the cost of a new customer:

| Situation | What to do first |
| --- | --- |
| Lifetime value below the cost of a new customer | Stop paying for new customers, check churn and pricing |
| 1 to 3 times | Keep spending under control, and first improve one of churn, gross margin or the cost of a new customer |
| More than 3 times, payback time shorter than the months of cash | Increase spending step by step, and calculate again after each increase |
| More than 3 times, payback time longer than the months of cash | Solve the cash problem first, for example by charging annually or raising money |

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Using revenue in place of gross margin | The lifetime value is too high | Take off the variable cost first |
| Counting only advertising as the cost of a new customer | The cost of a new customer is too low | Include salaries for sales, commissions and tools |
| Looking only at the average | You cannot see which channel loses money | Calculate each channel separately |
| Estimating churn from very few data | The same data can support opposite decisions | Use data from many months, and calculate the worst case |
| Ignoring discounts | The gross margin is too high | Calculate with the prices really agreed |
| Thinking that positive unit economics means the company will make a profit | Fixed cost is overlooked | Calculate the break-even number of customers as well |

## Your own numbers

| Number | My result | Period covered | Source of the data |
| --- | --- | --- | --- |
| Monthly gross margin per customer |  |  |  |
| Cost of a new customer |  |  |  |
| Monthly churn |  |  |  |
| Customer lifetime value |  |  |  |
| Payback time |  |  |  |
| Critical churn |  |  |  |
| Break-even number of customers |  |  |  |
| Months of cash |  |  |  |

**Done when**: you can write one sentence that says whether to spend more, the same or less on winning customers, which number this rests on, and on which day you will calculate again.
