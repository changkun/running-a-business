---
status: done
synopsis: "Why a profitable company runs out of cash: the cash conversion cycle and the money that growth ties up, derived from the time between paying and being paid. You will be able to judge how fast you can grow before you need money from outside."
---
# Cash and Time {#sec-cash}

This chapter answers one question: why can a company that makes money every month be unable to pay its wages? The answer is that earning money and receiving it happen on different days. A company that pays first and is paid later advances more money the larger its business gets. When it grows fast, the cash is used up before the profit has come in. How to make a cash forecast is in [+@sec-p-cash].

## Starting facts

This chapter uses two facts: payments take cash, and the future is uncertain.

Wages, rent and taxes all have a due date. On that day there has to be money in the account. Profit in the books, money that customers have promised and goods in the warehouse cannot be used to pay wages. And the company cannot fully control on which day customers pay.

## Derivation

### Step 1: profit and cash record two different things

Profit is recorded when services or goods are delivered, cash when money is received or paid. There is a reason for keeping them apart, see [+@sec-accounting]. As a result, the same event often affects the two differently:

| What happens | Profit at that time | Cash at that time |
| --- | --- | --- |
| Service delivered, customer pays after 60 days | rises | unchanged |
| The customer pays after 60 days | unchanged | rises |
| A batch of goods is bought and paid for | unchanged | falls |
| A customer pays for a year in advance | almost unchanged | rises |
| A machine is bought | falls later, month by month | falls at once |
| The principal of a loan is repaid | unchanged | falls |

Over the whole life of a company, from founding to closing, and leaving out the money that shareholders put in and take out, the two totals are equal in the end. But a company lives from day to day and must be able to pay on every due date. Whether it can carry on therefore depends on the cash balance of each day, and the profit of the whole year does not answer that question.

### Step 2: look at the lowest point, not at the end of the month

A company has 5,000 euros at the start of the month. On the 25th it has to pay 28,000 euros in wages and supplier bills, and on the 30th it receives 30,000 euros from customers.

- Over the whole month it receives 2,000 euros more than it pays, and the balance at the end of the month is 7,000 euros
- On the 25th the balance is 5,000 − 28,000 = −23,000 euros

The number at the end of the month looks fine, but on the 25th this company cannot pay. The money it needs is decided by the lowest point, and is at least 23,000 euros.

### Step 3: for how many days a deal ties up money

Take an invented wholesale company. From purchase to payment, its goods pass through four dates:

| Date | What happens |
| --- | --- |
| Day 0 | The supplier delivers |
| Day 30 | The company pays the supplier |
| Day 45 | The goods are sold to a customer |
| Day 105 | The customer pays |

The goods lie in the warehouse for 45 days, called days of stock. The customer pays 60 days after buying, called days of receivables. The company pays 30 days after it receives the goods, called days of payables. The company’s money goes out on day 30 and comes back on day 105, so it is tied up for 75 days:

cash conversion cycle = days of stock + days of receivables − days of payables

45 + 60 − 30 = 75 days. A service company has no stock, but the calculation works in the same way: the wages it has already paid come back only when the project is finished, the invoice is sent and the customer has paid.

### Step 4: turn days into an amount

Business goes on every day, so every day some money is advanced and some earlier money comes back. On any day, the money the company has tied up is made up of three items:

money tied up = stock + receivables − payables

Suppose this company sells goods for 1,000 euros a day, and the goods cost 700 euros. Stock and payables are counted at cost, receivables at the selling price:

| Item | Calculation | Amount (€) |
| --- | --- | --- |
| Stock | 45 days × 700 | 31,500 |
| Receivables | 60 days × 1,000 | 60,000 |
| Payables | 30 days × 700 | −21,000 |
| Money tied up |  | 70,500 |

These 70,500 euros have to stay in the business all the time. As soon as one old amount comes back, it turns into a new batch of goods. The money belongs to the company, but it cannot be taken out and used unless the business shrinks or the number of days gets shorter.

Revenue for the whole year is 365,000 euros, so each euro of yearly revenue ties up about 0.19 euros.

### Step 5: growth has to be paid for first

As long as the days stay the same, the money tied up is proportional to revenue. If revenue rises by 50%, the money tied up also rises by 50%, which is 35,250 euros.

Suppose the company has another 250 euros of other expenses a day, all paid on the same day. Its daily profit is 1,000 − 700 − 250 = 50 euros, a profit margin of 5%. Suppose revenue is 50% higher from the start of the year and all costs rise in the same proportion. Profit for the year is then 50 × 1.5 × 365 = 27,375 euros, less than the additional 35,250 euros needed. The company has made money this year, and its cash has fallen by about 7,900 euros.

How fast can it grow, then, for the profit to be just enough? Let w be the money tied up per euro of yearly revenue, p the profit margin, g the growth rate over a year and S the old yearly revenue. Growth ties up an additional w × g × S, and the profit of the year is p × S × (1 + g). Set the two equal and solve for g:

$$
g = \frac{p}{w - p}
$$

With p = 5% and w = 0.193 this gives about 35%. If yearly growth is no more than 35%, profit can pay for it. Faster growth has to use existing savings, loans or money from the shareholders. This assumes that all of the profit stays in the company, that no dividend is paid, and that tax is left out.

The formula also shows how to raise this limit: raise the profit margin, or tie up less money. If days of receivables are cut from 60 to 30, the money tied up falls from 70,500 euros to 40,500 euros. That frees 30,000 euros of cash at once, and the growth the company can pay for by itself rises to about 82%.

If w is less than or equal to p, the formula no longer applies. In that case profit is always enough, and growth needs no money from outside.

### Step 6: the faster the growth, the sooner the cash is gone

Now look at the changes month by month. Take an invented service company that starts with 60,000 euros of cash. Its revenue has always been 30,000 euros a month, and it begins to grow in month 1. Costs each month are 95% of revenue and are paid in the same month. Customers pay two months later, so in the first two months the company still receives the 30,000 euros from before the growth. It makes a profit every month, and its profit margin is always 5%.

| Growth per month | Cash at the end of month 6 (€) | Cash at the end of month 12 (€) | Profit over 12 months (€) |
| --- | --- | --- | --- |
| 0% | 69,000 | 78,000 | 18,000 |
| 2% | 62,744 | 65,172 | 20,520 |
| 5% | 52,222 | 39,884 | 25,069 |
| 10% | 31,269 | −24,462 | 35,284 |

The company with the most profit has the least cash. With growth of 10% a month, cash turns negative in month 10, while the books still show a profit every month.

The reason lies in what is received and paid each month. The costs paid this month follow this month’s revenue, but the money received is the revenue of two months ago. When revenue grows by 10% a month, the revenue of two months ago is only 1 ÷ 1.21 = 83% of today’s, which does not pay for costs of 95%. The same calculation shows that this company’s cash falls once it grows by more than about 2.6% a month.

```{figure}
//| figure: growth-terms
//| label: fig-growth-terms
//| fig-cap: "Cash at month end over 12 months, in thousands of euros, for companies that all have a profit margin of 5%. When customers pay two months later, faster growth means less cash; when they pay ahead, it is the other way around. The dot marks the month in which cash first falls below zero. The sliders change the speed of growth, the time of payment and the profit margin. Invented example."
```

### Step 7: when customers pay first, it works the other way

If customers pay in advance, the cash conversion cycle is negative and growth brings in cash. In the figure, the company whose customers pay 1 month ahead also grows by 10% a month, and its cash rises all the time.

Suppose an invented software company wins 10 new customers every month, and each pays the fee for a whole year at once, 1,200 euros, which comes to 100 euros a month. At the end of month 12:

- It has received 12,000 euros this month, and the service it provided this month is also worth 12,000 euros
- It has received another 66,000 euros on top, for service that customers have paid for and the company has not yet provided

In the books these 66,000 euros are a liability called deferred revenue, or payments received in advance. They have two consequences:

- **They stand for work that is not yet done**. If from next month there are no new customers and nobody renews, the company receives no more payments, and still has to serve its existing customers for almost a year. At a variable cost of 30% this takes about 20,000 euros, and wages and rent come on top
- **When growth stops, cash begins to fall**. The cash from payments received in advance keeps coming only as long as new customers keep joining. A company that has spent it as if it were profit loses its incoming payments and its savings at the same time when growth slows

So payments received in advance are money that customers give the company without interest. They are suited to paying for winning and serving these customers. They are not suited to paying dividends or to taking on fixed spending for a long time.

### Step 8: money that arrives later is worth less

10,000 euros today and 10,000 euros in 60 days are not the same. With the money today you can repay a loan and pay less interest, or buy goods and sell them again. This difference is called the time value of money.

The interest rate on a loan gives an estimate of it. Suppose the company borrows at 8% a year. A customer who pays 60 days later then costs it:

10,000 × 8% × 60 ÷ 365 = 132 euros, about 1.3% of the amount

Giving customers 60 days to pay is the same as lending them the money for 60 days without interest. For a company with a profit margin of 5%, this interest uses up about a quarter of the profit. When you make an offer, treat the payment terms as part of the price. How to calculate this over longer times is in [+@sec-capital].

### Step 9: the dates are uncertain, so keep a reserve

All the calculations so far assume that customers pay on the agreed day. In reality some pay late, and some do not pay at all. The days on which the company has to pay, however, can rarely be put off, least of all those for wages and taxes.

Being paid later and having to pay earlier both make the lowest point lower. So the cash you keep has to be more than the number worked out from the lowest point, and the extra part is there for payments that arrive late. How much to keep depends on what happens if the largest payment is late. A company with only one large customer has to keep more than one with a hundred small customers.

The JPMorgan Chase Institute in the United States studied the bank accounts of about 600,000 small businesses from February to October 2015. If money stopped coming in, the median business could pay 27 days of outgoings from its savings, and a quarter of the businesses fewer than 13 days ([report of 2016](https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/report-cash-flows-balances-and-buffer-days)). All these businesses had accounts at the same bank, and savings and credit lines elsewhere were not counted. Even with some allowance for this, it is clear that the savings of many small businesses cover only a few weeks of spending. If their main payment is a month late, they may be unable to pay.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | Money tied up | Growth it can pay for by itself |
| --- | --- | --- |
| Days of stock | rises | slower |
| Days of receivables | rises | slower |
| Days of payables | falls | faster |
| Share paid in advance | falls, and can become negative | faster |
| Profit margin | almost unchanged | faster |
| Growth rate of revenue | rises | unchanged, but growth may exceed the limit |

More days of payables tie up less money, but this passes the problem on to the supplier. Going beyond the agreed date can cost you deliveries, discounts and credit. So lengthen them only by negotiation, and never by paying late.

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| Business is about the same every day | There are seasons, for example stocking up at the end of the year | Use the highest amount tied up before the busy season; do not use the average of the year |
| The days do not change with growth | New customers are larger and ask for longer payment terms | Work out the days separately for the additional part |
| All receivables will be paid | A customer goes bankrupt or disputes the service | List them one by one, and do not count as future cash what will not be paid |
| Growth only ties up money for goods and wages | You also have to buy equipment or fit out premises | Add this spending separately |
| Growth does not affect the profit margin | Growth is bought with lower prices | Calculate again with the profit margin after the cut |
| No money can be had from outside | There are savings, a credit line or investors | You can grow faster, but first make sure that the money is really available, and when it arrives |

## Links to the other principles

- **@sec-unit**: payback time is how long the acquisition cost has to be advanced, which ties up money in the same way as paying for goods
- **@sec-fixed**: fixed cost has to be paid on time every month. A company with a high fixed cost gets into trouble sooner when revenue arrives late
- **@sec-accounting**: receivables, stock, payables and payments received in advance are all in the balance sheet, and the days can be worked out from the statements
- **@sec-capital**: loans and money from shareholders can fill the gap in time, at the price of interest or shares
- **@sec-uncertainty**: once the cash is gone, the company has no second chance, so check what happens if things go badly

## Check yourself

1. A company has 20 days of stock, 50 days of receivables and 40 days of payables. How many days is its cash conversion cycle?
2. The monthly revenue of a service company grows from 50,000 euros to 80,000 euros, and customers pay after 45 days on average. By roughly how much do receivables rise?
3. The company repays 20,000 euros of loan principal. By how much do profit and cash change?
4. Two companies both have a profit margin of 4%. Per euro of yearly revenue, one ties up 0.10 euros and the other 0.24 euros. How fast can each grow per year and still pay for it out of profit?
5. All customers of a software company prepay annual fees, and there is a lot of cash in the account. The owner plans to use it for a five-year office lease. What would you point out?
6. A salesperson says: “The customer is willing to pay 1% more if we change the payment terms from 30 days to 90 days.” The company borrows at 8% a year. Looking only at the cost of the money, is it worth it?

### Answers

1. 30 days. 20 + 50 − 40 = 30.
2. By about 45,000 euros. Revenue is 30,000 euros a month higher, and 45 days are about a month and a half.
3. Profit does not change, and cash falls by 20,000 euros. Only the interest is an expense.
4. About 67% and 20%. 4% ÷ (10% − 4%) = 67%, 4% ÷ (24% − 4%) = 20%.
5. This cash stands for service that has not yet been provided. When there are fewer new customers, incoming payments fall first, while the service and the rent still have to be paid for. First work out how long the cash lasts without new customers, and then decide how long a lease the company can carry.
6. No. Waiting 60 more days costs about 8% × 60 ÷ 365 = 1.3%, more than the additional 1%. And the longer you wait, the more likely it is that the money never comes.
