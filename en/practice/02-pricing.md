---
status: done
synopsis: "Make a price list from the customer’s ceiling and your own cost floor, write down a limit for discounts, and then use small steps to try a new price, raise prices for existing customers and sell annual plans paid in advance."
---
# Pricing {#sec-p-pricing}

At the end of this chapter you will have a price list and a limit for discounts, and you will know how to try a new price and how to raise the price for existing customers.

It rests on two principles: there is a ceiling to what customers are willing to pay and a floor to what the company can accept, and every price between them is possible ([+@sec-value]); price minus variable cost is the gross margin per customer, and it decides whether the money spent on winning the customer comes back ([+@sec-unit]).

## What you need

- The records of at least 10 interviews, stating what customers do now and what they lose each month, from [+@sec-p-positioning]
- Variable cost per customer, cost of a new customer (customer acquisition cost), churn and monthly fixed cost, from [+@sec-p-unit]
- Your last 10 quotes: the price quoted, the price agreed, and the reason where there was no sale
- A list of existing customers with price, discount and the date the contract ends
- The published prices of three alternatives, including what it costs customers to do the job themselves

## Steps

1. **Choose the unit you charge for**. Per customer, per person, by usage, or per project
2. **Calculate the floor**. In the short run it is the variable cost; in the long run it also includes the cost of winning customers and the fixed cost
3. **Estimate the ceiling**. Work out from the interviews how much customers save each month, minus the cost of changing over (switching cost)
4. **Choose a price in the range**
5. **Make a price list**. At most three plans, with a clear statement of what each includes
6. **Set the limit for discounts**. Write down the lowest price, what you get in return, and who can approve it
7. **Try it on a small scale**. Use it with new customers first, and write down in advance when to stop
8. **Deal with existing customers afterwards**

### Choosing the unit you charge for

A good unit meets three conditions: the more customers benefit, the more they pay; the higher your cost, the more you receive; and customers can work out before buying how much they will have to pay.

| Unit | Suited to | What to watch |
| --- | --- | --- |
| Fixed amount per customer per month | Customers whose usage is about the same | You may lose money on the customers with the highest usage |
| Per user | Each person benefits separately | Customers share accounts, or give access to only a few people |
| Per unit of usage | Costs that rise with usage | Customers find it hard to predict the bill; you can add a monthly cap |
| Per project | Scope that can be written down in advance | Charge separately when the scope grows |
| Per hour | Work that cannot be described in advance | The faster you work, the less you receive |

Units can be combined. For example, a fixed monthly fee includes a certain amount of usage, and anything above it is charged separately.

## A worked example

The invented subscription software company now charges 100 euros a month. Its variable cost is 30 euros, its cost of a new customer 560 euros, its monthly churn 5% and its monthly fixed cost 20,000 euros, and it plans to win 20 new customers a month. The company is losing money and is thinking of raising the price. The background is in [+@sec-c-subscription].

### The floor

In the short run the floor is 30 euros. Below it, every additional customer adds to the loss.

In the long run the floor depends on the number of customers. With 20 coming in each month and a churn of 5%, the number finally settles at 20 ÷ 5% = 400. Each customer then has to carry, per month:

| Item | Calculation | Per month (€) |
| --- | --- | --- |
| Variable cost |  | 30 |
| Replacing customers who leave | 5% × 560 | 28 |
| Fixed cost | 20,000 ÷ 400 | 50 |
| Floor in the long run |  | 108 |

The present 100 euros is below 108 euros. If the company goes on winning customers at this rate, it will never make a profit and will in the end still lose 400 × 8 = 3,200 euros a month. This is the reason for thinking about a higher price.

### The ceiling

Suppose the company has interviewed 10 customers. With the software they save 190 euros of work a month on average. Changing over costs 120 euros once, or 10 euros a month spread over 12 months.

- For customers who fully believe that the software works, the ceiling is 190 − 10 = 180 euros
- For customers who are only 80% sure, the ceiling is 80% × 190 − 10 = 142 euros

New customers see the second number, so use 142 euros. The method is in [+@sec-value].

### Choosing the price

The possible range is 108 to 142 euros. The price has to leave customers a clear benefit, or they will choose to stay as they are. It also has to be above the floor, or the company earns nothing. The company chooses 120 euros. New customers have a benefit of about 22 euros a month, and customers who have used the software and are sure that it works have 60 euros. If churn stays the same, the company makes a profit of 400 × 12 = 4,800 euros a month with 400 customers.

```{figure}
//| figure: price-receipts
//| label: fig-price-receipts
//| fig-cap: "What one price leaves the customer and the company. The customer is 80% sure that the software works, and the company has 400 customers. Fictional numbers."
```

gross margin rate = (revenue − direct cost) ÷ revenue. At 100 euros it is 70%, at 120 euros 75%. The price rises by only 20%, while the gross margin per customer goes from 70 to 90 euros, a rise of 29%.

Do not set your price by other companies’ gross margin rates. Companies differ in what they count as direct cost. In the data on listed companies in the United States compiled by Damodaran at New York University for January 2026, the gross margin rate is 71.7% for system and application software and 26.3% for food and grocery retail ([data table](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html)). A difference like this comes from the nature of the business and does not show who sets prices well.

### Do not only ask customers what they would pay

If you ask directly “How much would you pay?”, the number you get is usually too high. An analysis of 77 studies found that the willingness to pay that people state is on average 21% higher than when they really pay ([Schmidt and Bijmolt, 2020, abstract](https://ideas.repec.org/a/spr/joamsc/v48y2020i3d10.1007_s11747-019-00666-6.html)). These studies are about consumer goods and the gap may be different for business customers, but the direction is worth remembering.

It is more reliable to ask about spending: how much time does it take each month now, what would it cost to hire someone for it, and what did you pay the last time you bought something similar? The most reliable answer is what customers do after they receive a quote.

## The price list

A price list should let customers find the right plan within a minute. An example:

|  | Monthly | One year in advance | Large customers |
| --- | --- | --- | --- |
| Price | 120 euros a month | 1,320 euros a year | Individual quote, no less than 108 euros a month |
| Includes | All features, with a monthly cap on usage | Same as monthly | Same as monthly; additional support is charged separately |
| Payment | Charged automatically in the first week of each month | In full on signing | By invoice, due within 30 days |
| Term | Monthly, can be stopped at any time | 12 months | 12 months or more |

- **Do not have many plans**. Every additional plan is one more set of rules to explain and maintain. It is best if the three plans differ in only one or two things
- **State clearly what is not included**, such as importing data, training and custom development
- **State whether tax is included**. When you sell to businesses, prices are usually given without value added tax, with the note “plus VAT”. When you sell to consumers, many countries require the total price including tax. As of December 2026, this is the case for example under Germany’s price indication regulation (PAngV, [Section 1](https://www.gesetze-im-internet.de/pangv_2022/__1.html) and [Section 3](https://www.gesetze-im-internet.de/pangv_2022/__3.html))

### What discount is a year in advance worth?

Payment in advance has two benefits: the money arrives at once, and the customer will not leave within the 12 months. In the example, a year in advance costs 1,320 euros. That is the price of 11 months, or 8.3% less.

With a monthly churn of 5%, a customer on the monthly plan makes only about 9.2 payments on average in 12 months.

| Customer | Gross margin in 12 months (€) |
| --- | --- |
| Pays a year in advance, 1,320 − 12 × 30 | 960 |
| Average customer on the monthly plan, 9.2 × 90 | 827 |
| Customer on the monthly plan who is certain to stay a full year, 12 × 90 | 1,080 |

With an average customer, payment in advance brings the company about 130 euros more. With a customer who would have stayed the full year anyway, it brings 120 euros less. Those willing to pay in advance are often the very people who would have stayed, so the real benefit is smaller than the average. The largest discount you can give can be calculated as well: when the annual price falls to about 1,190 euros, or about 17.5% less, there is no benefit left with an average customer.

A company short of cash also has to count the value of having the money early. It gets 1,320 euros on the first day, while a customer on the monthly plan pays only 120 euros in the first month. But this money stands for 12 months of service and must not be spent as if it were profit, see [+@sec-cash]. The contract has to say whether money is refunded when the customer stops early, and how the amount is calculated.

## The limit for discounts

A discount comes straight out of the gross margin; the variable cost does not fall by a cent. So even a small discount takes many more sales to make up for it:

| Discount | Additional sales needed at a gross margin rate of 70% | Additional sales needed at a gross margin rate of 30% |
| --- | --- | --- |
| 5% | 8% | 20% |
| 10% | 17% | 50% |
| 15% | 27% | 100% |
| 20% | 40% | 200% |
| 30% | 75% | No gross margin left; no amount of sales makes up for it |

additional sales needed = discount ÷ (gross margin rate − discount).

The company in the example sets its limit at the long-run floor of 108 euros, which is a discount of at most 10%. This discount takes the gross margin per customer from 90 to 78 euros, and it takes about 15% more sales to keep the total gross margin. With a discount of 20%, each customer pays only 96 euros, less than 108, and with 400 customers the company is again losing 4,800 euros a month.

Write the rules for discounts on one page and give a copy to everyone who sends quotes:

| Discount | In return for | Approved by |
| --- | --- | --- |
| Up to 8.3% | Payment for a year in advance | The person who quotes |
| Up to 10% | A two-year contract, or permission to publish the customer’s results | The owner |
| Above 10% | Not given. Reduce the scope instead | Nobody |

- **The two discounts cannot be combined**. A year in advance with another 10% off leaves only 99 euros a month, which is below the limit
- **Every discount has to get you something**. A discount without anything in return tells customers that the full price was not real
- **Write down an end date**. Without one, a 10% discount for a customer who stays 20 months on average brings in 240 euros less
- **When a customer says it is too expensive, reduce the scope first**. With one service fewer or a little less usage, the price comes down with it, and the full price stays as it is
- **Record the price agreed**. Calculate the gross margin with the price that was really agreed, and not with the number on the price list

## How to try a new price

Large websites often divide visitors at random into two groups, show each a different price, and compare the share who buy. A small company has too few customers to reach a reliable conclusion this way.

Suppose you send 80 quotes a month and 25% close, exactly 20 new customers. The price goes from 100 to 120 euros and the gross margin per customer from 70 to 90 euros. Looking only at the gross margin at the time of sale, you do not lose by the higher price as long as the closing rate is at least 25% × 70 ÷ 90 = 19.4%. To tell 25% and 19.4% apart reliably with random groups takes about 875 quotes in each group, 1,750 for both, and about 22 months.

If each price is tried with only 40 quotes, and 10 and 8 of them close:

| Price | Closed | Closing rate | 95% confidence interval |
| --- | --- | --- | --- |
| 100 euros | 10 of 40 quotes | 25% | 13% to 41% |
| 120 euros | 8 of 40 quotes | 20% | 9% to 36% |

The two intervals overlap for the most part and cannot show which price is better. The reason is in [+@sec-uncertainty]. So a small company tries a price in another way:

1. **Use the new price only for new customers**. Existing customers are not affected, and you can go back at any time
2. **Write down in advance when to stop**. For example, if no more than 4 of 40 quotes close, stop and check. If the true closing rate is still 20%, the chance of so few happening by accident is only about 8%
3. **Record the reason for every quote that does not close**. Which kind of customer refused because of the price, and what did they choose in the end
4. **Look at the customers who buy as well**. Are they still the kind you want, and have usage and churn changed
5. **Decide after 40 quotes**. If the point for stopping has not been reached, put the new price into the price list

This way cannot prove that 120 euros is better than 100, but it finds serious mistakes fairly early. The benefit of a higher price is worked out from the gross margin and does not have to be proved by a trial. What the trial has to check is whether customers leave in large numbers.

Do not quote two prices to the same kind of customer at the same time without giving a reason. Customers compare notes, and when they find out, what you lose is their trust.

## Raising the price for existing customers

Deal with existing customers once the new price is holding with new ones.

### First work out how much churn you can bear

The company in the example has 100 existing customers and a monthly gross margin of 7,000 euros. At 120 euros, the gross margin per customer is 90 euros, and as long as 78 of them stay, the total does not fall. So if no more than 22 leave at once, the company does not lose in that month. [+@sec-c-subscription] assumes that an additional 5% leave because of the higher price. That leaves 95, with a monthly gross margin of 8,550 euros, 1,550 more than before.

You also have to look at churn afterwards. If monthly churn rises from 5% to more than 6.4% for good, the gross margin that a customer brings in all is lower than before the price was raised. The calculation is in question 1 of @sec-c-subscription.

Never raising the price for existing customers has a cost too. With 100 existing customers each paying 20 euros less a month, it is 2,000 euros a month.

### Steps

1. **Check the contract**. Can the price be changed, how many days’ notice are needed, and may customers end the contract early because of it? Where nothing is agreed, wait until the renewal or obtain the customer’s consent
2. **Notify 20 customers first**. Choose mid-sized ones whose contracts allow a change. Normally 1 of them would leave in a month; if 4 or more leave, stop and ask for the reasons
3. **State three things clearly**: the new price, the date it begins, and what customers can do. You can offer the choice of paying for a year in advance at the old price
4. **Give enough time**. At least one to two months in advance
5. **Contact your few largest customers one by one**, so that they do not learn of it from a mass mailing
6. **Give the real reason**
7. **After three months, check** churn, the customers who moved to a cheaper plan, and requests for support

Whether it matters which reason you give is something a field experiment offers a clue about. A self-storage company in Canada raised the price by 5% or 15% for about 1,600 existing customers, gave them different reasons at random, and followed them for 10 months. In the group given market rates as the explanation, 29.5% fewer customers left than in the group given no reason. Explaining it by higher costs or better quality made about as much difference as giving no reason ([press release of the University of Tennessee, 2026](https://haslam.utk.edu/news/ut-haslam-researcher-finds-messaging-matters-in-price-increase-notifications/); the paper appeared in the Journal of Marketing). This is only one company in one industry, and it is a lot of trouble for storage customers to move out, so the result cannot simply be applied to software. The researchers also point out that the reason has to be true.

A clause saying that “prices can be adjusted at any time” is not necessarily valid. As of December 2026, in Germany a clause in a standard contract is invalid if it puts the other side at an unreasonable disadvantage or is unclear, and contracts between businesses are subject to this review as well ([Section 307 of the German Civil Code (BGB)](https://www.gesetze-im-internet.de/bgb/__307.html), [Section 310](https://www.gesetze-im-internet.de/bgb/__310.html)). Have a local lawyer look at a price adjustment clause before you use it, see [+@sec-p-contracts].

## How to judge

| Situation | What to do first |
| --- | --- |
| The price is below the variable cost | Stop taking new customers at this price at once |
| The price is below the long-run floor | Raise the price, cut the fixed cost or win more customers; do at least one |
| The ceiling is below the long-run floor | Changing the price alone does not help. First see whether a lower fixed cost or more customers can bring the floor down; if not, change the kind of customer or the product |
| Almost every quote closes, and nobody negotiates | The price may be too low; try the next step up with new customers |
| Most people refuse because of the price and can name a cheaper choice | First check the kind of customer and whether the value has been explained clearly, then think about the price |
| More than half of the sales are at a discount | The price list no longer shows the real price; make a new one or be stricter with discounts |

Check the price every six months. Alternatives change, and so do costs.

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Setting the price at cost plus 30% | You charge too little when the value to customers is high, and cannot sell when it is low | Cost decides only the floor; for the price, look at the value to customers |
| Being a little cheaper than the competitor | Price is all that is left to compare, and the other side can cut it too | First find the difference that customers care about most |
| Mixing up gross margin rate and markup | A markup of 30% is a gross margin rate of only 23% | Always calculate with the gross margin rate |
| Giving discounts on the spot to close a sale | Every customer has a different price, and nobody remembers why | Use the rules for discounts, and get something in return each time |
| Comparing two prices with a dozen or so quotes | Chance is taken for a conclusion | Decide in advance when to stop, and look at the reasons |
| Raising the price for all existing customers on the same day | A mistake cannot be taken back | Notify 20 first |
| Not raising the price for years, then raising it a lot | Customers are caught unprepared | Put it in the contract and adjust in small steps at regular intervals |

## Decision exercises

1. **A large customer wants 15% off**: a repair company charges 80 euros per visit, with a variable cost of 40 euros. A large customer asks for 15% off and promises to go from 20 to 25 visits a month. Do you accept?
2. **The result of a price trial**: a company raised its price from 100 to 110 euros, with a variable cost of 50 euros. Before the change 15 of 60 quotes closed, afterwards 13 of 60. The owner thinks that the higher price has failed. What do you think?
3. **To raise or not to raise**: a software company has 200 customers at 50 euros a month, with a variable cost of 15 euros. The owner wants to raise the price to 60 euros and worries that 30 will leave. Is it worth it? What else do you have to look at?

### Answers

1. **Do not accept on these terms**. The gross margin per visit falls from 40 to 28 euros. It is now 20 × 40 = 800 euros a month; with the discount it is 25 × 28 = 700 euros, so 5 more visits earn 100 euros less. It takes at least 29 visits to be worthwhile. You can propose this: once there are 30 visits in a month, those above 30 are discounted.
2. **There is no evidence that it failed**. The gross margin per customer went from 50 to 60 euros. It takes 12.5 sales to keep the total gross margin, 13 is more than that, and the total went from 750 to 780 euros. A difference as small as 15 to 13 sales is very likely chance. Keep the new price and record the reasons when a quote does not close.
3. **By these numbers it is worth it**. The gross margin is now 200 × 35 = 7,000 euros a month. After the change it is 45 euros per customer, and the total does not fall as long as 156 stay, so 44 can leave. If 30 leave, 170 are left and the gross margin is 7,650 euros. You also have to look at which customers leave and whether monthly churn rises afterwards. Notify 20 first, then decide about the rest.

## Your own numbers

| Number | My result | Based on |
| --- | --- | --- |
| Unit you charge for |  |  |
| Floor in the short run: variable cost |  |  |
| Floor in the long run |  |  |
| Ceiling, reduced for customers’ confidence |  |  |
| Price chosen |  |  |
| Gross margin rate |  |  |
| Limit for discounts |  |  |
| When to stop the price trial |  |  |

Then write your price list:

|  | Plan 1 | Plan 2 | Plan 3 |
| --- | --- | --- | --- |
| Price |  |  |  |
| Includes |  |  |  |
| Does not include |  |  |  |
| Payment and term |  |  |  |

**Done when**: you have a price list that states the unit, the scope, the way of paying and whether tax is included, and a limit for discounts that states the lowest price, what you get in return and who approves it. Everyone who sends quotes has a copy of both.
