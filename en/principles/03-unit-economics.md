---
status: done
synopsis: "Whether one more customer earns or loses the company money: first the basic formulas, then three common cases, in which some customers leave sooner than others, new customers cost more and more, and what a customer pays each month changes."
---
# Unit Economics {#sec-unit}

Unit economics answers one question: with one more customer, does the company earn more or lose more? The answer compares two numbers: what it cost to win this customer, and how much money the company keeps from them before they leave. This chapter first derives the formulas from the simplest assumptions. It then relaxes the assumptions to deal with three common cases: some customers leave quickly and others slowly, new customers cost more and more, and what each customer pays changes.

How to get these numbers from your bills is in [+@sec-p-unit]. How a company uses them to decide is in [+@sec-c-subscription].

## Starting facts

This chapter uses two facts: resources are limited, and the future is uncertain.

Once money has been spent on winning customers it cannot be used for anything else, so it has to come back from the customers it brought. Customers will leave later, and nobody knows beforehand when, so the calculation can only use averages.

## Derivation

The numbers below all come from an invented subscription software company. A customer pays 100 euros a month. Serving a customer costs the company an additional 30 euros a month. Last quarter it spent 16,800 euros to win 30 new customers, 560 euros each on average. Every month 5% of the customers leave.

### Step 1: look only at what is added

With one more customer, some spending rises and some does not. To judge whether this customer is worth having, count only the part that rises.

- **Variable cost**: rises with the number of customers or with usage, for example the fees for using an AI model and payment fees
- **Fixed cost**: does not rise with one more customer, for example the office and the accountant

monthly gross margin per customer = monthly price − monthly variable cost

For this company it is 100 − 30 = 70 euros.

Some spending rises in steps. One support employee can look after 150 customers, and when the 151st arrives, another person has to be hired. For one more customer, this is like a fixed cost. For growth from 100 to 1,000 customers, it is a variable cost. So first say how many customers you intend to add, and then decide which kind an item belongs to.

### Step 2: how long customers stay on average

Assume that every customer is equally likely to leave in each month, with probability c. This is the monthly churn. A customer is certainly there in the first month. After that month they stay with probability 1 − c. If they stay, their situation is exactly the same as when they were new. So the average number of months S that a customer stays satisfies:

$$
S = 1 + (1-c)\,S
$$

Solved for S:

$$
S = \frac{1}{c}
$$

With a monthly churn of 5%, customers stay 1 ÷ 5% = 20 months on average.

Twenty months is an average, and most customers do not stay that long. With 95% staying each month, fewer than half are still paying in month 15. The few who stay for many years pull the average up.

### Step 3: the total gross margin from one customer

At 70 euros a month for 20 months on average, the total is 1,400 euros. This number is called the **customer lifetime value**:

customer lifetime value = monthly gross margin per customer ÷ monthly churn

These 1,400 euros come in slowly. For 100 customers who arrive at the same time, it looks like this month by month:

| Month | Customers still paying | Gross margin in the month (€) | Gross margin so far per customer on average (€) |
| --- | --- | --- | --- |
| 1 | 100 | 7,000 | 70 |
| 2 | 95 | 6,650 | 137 |
| 3 | 90 | 6,318 | 200 |
| 12 | 57 | 3,982 | 643 |
| 24 | 31 | 2,151 | 991 |
| 36 | 17 | 1,163 | 1,179 |
| 60 | 5 | 339 | 1,336 |

Customers are rounded to whole numbers, and gross margin is calculated from the unrounded number of customers. In the first year only 46% of the 1,400 euros comes in.

### Step 4: compare with the cost of a new customer

What it takes on average to win a new customer is called the **cost of a new customer**, or customer acquisition cost. One more customer earns the company something only when the lifetime value is higher. In the example it is 1,400 euros against 560 euros, 2.5 times as much.

Putting in the formula of step 3 gives an upper limit for churn:

critical churn = monthly gross margin per customer ÷ cost of a new customer

In the example it is 70 ÷ 560 = 12.5%. If actual churn is above it, the company loses money on every additional customer.

### Step 5: how long until the money is back

The lifetime value only says whether the money comes back in the end. It does not say when. Until then, the company has to advance it.

Without churn, payback time = cost of a new customer ÷ monthly gross margin per customer, in the example 560 ÷ 70 = 8 months.

With churn, the customers who are left also have to carry what was spent on those who have gone, and it takes longer. After n months, the gross margin so far per customer on average is

$$
\frac{m}{c}\left(1-(1-c)^n\right)
$$

Here m is the monthly gross margin per customer. Set this equal to the cost of a new customer k and solve for n:

$$
n = \frac{\ln\left(1 - \dfrac{c\,k}{m}\right)}{\ln(1-c)}
$$

In the example it is about 10 months. When churn reaches the critical value, c × k ÷ m equals 1, the number in the brackets is zero and n becomes infinite, which agrees with the conclusion of step 4.

This is where the basic formulas end. They assume that all customers are alike, that the price of a new customer does not change, and that the monthly gross margin from each customer does not change either. The next three steps relax these three assumptions one by one.

### Step 6: some customers leave quickly, others slowly {#sec-unit-kinds}

Suppose new customers are really of two kinds, which cannot be told apart when they arrive:

|  | Kind A | Kind B | Together |
| --- | --- | --- | --- |
| Share of new customers | 60% | 40% | 100% |
| Monthly churn | 15% | 2.5% |  |
| Average stay (months) | 6.7 | 40 | 20 |
| Lifetime value (€) | 467 | 2,800 | 1,400 |
| Less the cost of a new customer, 560 euros | −93 | 2,240 | 840 |

The column for both together is exactly the same as before: 20 months on average, 1,400 euros. Yet six customers in ten lose the company money, and all of the profit comes from the other four.

```{figure}
//| figure: two-kinds
//| label: fig-two-kinds
//| fig-cap: "Gross margin so far per customer on average, in euros. Kind A soon levels off and stays below the cost of a new customer; kind B keeps rising. The sliders change the share of kind A and the churn of each kind. Invented numbers."
```

Three conclusions follow.

**The churn of one group of customers falls month by month**. This group loses 60% × 15% + 40% × 2.5% = 10% in its first month. Kind A leaves quickly, so there is more and more of kind B among those who are left, and after a year only about 5% leave each month. The churn goes on falling after that and slowly approaches the 2.5% of kind B. In this example no customer has become more loyal. What has changed is who is left.

**The churn of the whole company depends on how long its customers have been there**. With the same two kinds of customers and 20 new ones a month, different companies will measure different numbers:

| Situation of the company | Monthly churn it measures | 70 euros divided by it (€) |
| --- | --- | --- |
| Just opened, all customers are new | 10% | 700 |
| One year after opening | about 8.1% | about 860 |
| In business for a long time, the number of customers and the shares of the two kinds no longer change | 5% | 1,400 |
| Then stopped winning customers, one year later | about 3.1% | about 2,300 |

The true average value is 1,400 euros all along. A young company, or one whose number of customers is growing fast, will underestimate it, because a large share of its customers are new. A company that has stopped winning customers will overestimate it. Dividing directly is exactly right only when the number of customers who arrive each month and the shares of the two kinds have stayed the same for a long time.

**Payback takes longer too**. With 5% for everyone it is 10 months. Calculated for the two kinds separately it is 13 months, because early losses are faster than the average.

So when some customers leave quickly and others slowly, put the customers who arrived in the same month into one group and record how many of each group are left month by month, see [+@sec-p-retention]. Then find out how the two kinds differ when they arrive, for example in channel, industry or size of company. Once you can tell them apart, calculate for each kind: a customer of kind A has to cost less than 467 euros, and one of kind B may cost up to 2,800 euros. If both cost 560 euros, spend money only on kind B.

### Step 7: new customers cost more and more {#sec-unit-last}

The 560 euros are an average of the past. The customers who are easiest to find usually come first, and further money finds fewer and fewer. Take a different assumption and look at spending as it rises from zero:

| Spending per month (€) | New customers | Average per customer (€) | The last ones added, each (€) | Value of all of them minus spending (€) |
| --- | --- | --- | --- | --- |
| 5,600 | 10 | 560 | 560 | 8,400 |
| 11,200 | 16 | 700 | 933 | 11,200 |
| 16,800 | 20 | 840 | 1,400 | 11,200 |
| 22,400 | 23 | 974 | 1,867 | 9,800 |

At 22,400 euros the average customer costs 974 euros, still less than 1,400 euros, so it seems that spending could rise further. But the last 5,600 euros bring only 3 more customers, at 1,867 euros each, which is 467 euros more than the gross margin they can bring. This money should not be spent.

The rule is: **increase spending until the last customers added cost as much as their lifetime value**. Beyond that, the total gets worse. The average includes the cheap customers from earlier and leads people to spend too much. In the example the third level is exactly equal: going from 11,200 to 16,800 euros leaves the total unchanged, but the company has to advance another 5,600 euros, so the second level is enough.

The rule has two conditions: the more is spent, the more each additional customer costs, and later customers bring in as much gross margin a month and stay as long as the earlier ones. If later customers leave sooner, compare with their own lifetime value.

```{figure}
//| figure: last-customer
//| label: fig-last-customer
//| fig-cap: "Each box is a further 5,600 euros. Its width is the new customers it brings, its height what each of them costs. The horizontal line is the lifetime value of a customer; a box that rises above it does not pay. The slider changes churn. Invented numbers."
```

A company with little cash should stop sooner. At the second level of spending each further customer costs 933 euros, less than 1,400 euros, and there is a gain in the end. But with churn counted it takes about 21 months to come back. A company that can wait only 12 months can spend at most 643 euros on a customer, which is the gross margin so far in month 12 in the table of step 3, and has to stop at the first level.

### Step 8: monthly revenue changes, and later money is worth less than money now {#sec-unit-change}

Some customers use more and more, and some move to a cheaper plan. Suppose the monthly gross margin of those who stay grows by g. Also, money that arrives later is worth less than money today, so for every month of waiting it is divided by 1 + r. This is called discounting; the reasons are given in [+@sec-capital]. So with each month that passes, the money expected from a customer is multiplied by

$$
q = \frac{(1-c)(1+g)}{1+r}
$$

Adding up the months works as in step 2:

$$
\text{lifetime value} = \frac{m}{1-q}
$$

When g and r are both zero, 1 − q is just c, and we are back at the formula of step 3. Here g and r are both per month. Discounting at 10% a year is about 0.8% a month.

The formula has three conditions: q is below 1; g, c and r are the same in every month; and all customers have the same churn. When there are two kinds of customers, calculate each kind separately and then take the average weighted by their shares.

| Case, everything else unchanged | Lifetime value (€) |
| --- | --- |
| Gross margin constant, no discounting | 1,400 |
| Those who stay bring 1% more every month | 1,728 |
| Those who stay bring 1% less every month | 1,176 |
| Discounted at 10% a year | 1,217 |

Growth of 1% a month sounds small, yet it raises the value by 23%. Discounting lowers it by 13%. The longer customers stay, the more discounting matters: with a monthly churn of only 1%, the value is 7,000 euros without discounting and only about 3,930 euros discounted at 10% a year.

The formula also has a danger. If those who stay grow by more than 5.3% a month, q is above 1 without discounting. The sum over the months then has no limit, and the formula gives a negative number that means nothing. Real customers do not grow forever. When you get such a result, count only the time you can see clearly, for example three years, and do not project any further.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | Lifetime value | Payback time | Example |
| --- | --- | --- | --- |
| Price | rises | shorter | From 100 to 110 euros, the gross margin goes from 70 to 80 euros and the value rises by 14% |
| Variable cost | falls | longer | From 30 to 40 euros, the value falls by 14% |
| Monthly churn | falls | longer | From 5% to 6%, the value falls from 1,400 to 1,167 euros |
| Cost of a new customer | unchanged | longer | From 560 to 700 euros, payback goes from 10 to 13.5 months |
| Fixed cost | unchanged | unchanged | More customers are needed to break even, see [+@sec-fixed] |

In practice several quantities change together. A higher price may raise churn, and spending more on winning customers may raise the cost of each. To judge a decision, put in all the changes it causes at once and calculate again.

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| Every customer is equally likely to leave in each month | Many new customers leave in the first months, and then it settles | Group customers by the month they signed up, see step 6 |
| The cost of a new customer does not change with spending | The customers who are easy to find are used up | Work out what the last customers added cost, see step 7 |
| The monthly gross margin from each customer does not change | Customers use more, move to a cheaper plan, or differ a lot in usage | Add the rate of growth, or calculate customer by customer, see step 8 |
| The value of time is left out | Customers stay for several years | Discount, see step 8 |
| The way of winning customers can be repeated | Customers come mainly through people the owner knows | Record for each customer where they came from, their gross margin and why they left; do not calculate a multiple yet |
| Customers pay by the month | They buy once and that is all | Take an order or a project as the unit, see [+@sec-t-industries] |
| The numbers come from enough customers | There are only a few dozen customers | Work out the range in which the true number may lie and calculate again with the unfavorable end, see [+@sec-uncertainty] |

## Links to the other principles

- **@sec-fixed**: every customer may pay back what they cost to win and the company may still make a loss, because the fixed cost has to be paid as well
- **@sec-cash**: until payback the company has to advance the money, and whether it lasts until then is a question of cash
- **@sec-capital**: winning customers is an investment too, and is compared in the same way as buying equipment
- **@sec-uncertainty**: with very few customers, churn can only be estimated within a wide interval

## Check yourself

1. Which kind of cost does the fixed salary of a salesperson belong to?
2. The lifetime value is 4 times the cost of a new customer, and the company can still run out of cash within half a year. Why?
3. Monthly churn falls from 5% to 2.5%, and everything else stays the same. How many times the old lifetime value is the new one?
4. A company has won no new customers for a year, and its monthly churn has fallen from 5% to 3%. The owner says the product has become better. How do you check this?
5. Spending 10,000 euros a month brings 20 customers. At 14,000 euros it is 24. The lifetime value of a customer is 900 euros. Should the spending be raised?
6. Fixed cost doubles. Does critical churn change?

### Answers

1. The cost of a new customer. The salary is paid in order to win new customers and has to be divided by the number of new paying customers in the same period.
2. The multiple does not contain time. The company has to advance the acquisition cost until payback, and has to pay the fixed cost every month as well.
3. Twice. The lifetime value is inversely proportional to churn.
4. Group customers by the month they signed up. If each group loses as many as before after the same number of months, the product has not changed, and those who are left are simply the long-standing customers. Only if the later groups lose fewer than the earlier groups did after the same number of months is there an improvement. For example, look at months 13 to 24 of both, and compare the customers who arrived in the year before the company stopped with those who arrived one year earlier. Whether the first months of new customers have improved can only be seen once the company wins customers again.
5. No. The average per customer rises from 500 to 583 euros, still below 900 euros. But the additional 4,000 euros bring only 4 customers, at 1,000 euros each, which is more than 900 euros.
6. No. Critical churn depends only on the gross margin per customer and the cost of a new customer. What fixed cost affects is the break-even number of customers.
