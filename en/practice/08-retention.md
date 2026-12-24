---
status: done
synopsis: "Group customers by the month they signed up to see when they leave, find the real reason for each one, work out how much an improvement is worth, and then decide which kind to deal with first."
---
# Retention {#sec-p-retention}

Retention means that customers go on paying. At the end of this chapter you will know in which period customers leave and why, and you will have a table that sorts the reasons for leaving and says what to do about each. You will also be able to work out what it is worth to the company when churn falls by one percentage point.

The principle behind it is that money spent on winning customers has to be earned back over the time they stay, see [+@sec-unit].

## What you need

- For each customer the start date, end date, price and the channel they came from
- For each customer the date they last used the product or last placed an order
- Contact details of the last 10 to 20 customers who left
- Records of failed payments
- The end dates of customers who pay by the year

## Steps

1. **Define churn**. For customers who pay by the month, the day they stop paying counts as the day they left. In a business without contracts, such as a restaurant or a shop, set a period yourself, for example 90 days without a visit
2. **Calculate monthly churn**. Customers lost in the month ÷ customers at the start of the month. Those who joined during the month are not counted
3. **Group customers by the month they signed up**, and see in which month they leave
4. **Find the reason for every customer who left**, and record it by the table of reasons
5. **Work out what each kind of reason is worth**, and choose one to deal with first
6. **Change one thing, and write down the expected result and the date you will check it**
7. **Update the table of groups every month, and calculate net revenue retention every quarter**

## The table of groups

A single number for churn mixes old and new customers. Take the customers who came in the same month as one group and see how many of each group are left later on. This shows in which period the problem lies.

### A worked example

The invented subscription software company begins with 100 customers and wins 20 new ones a month; the background is in [+@sec-c-subscription]. Suppose that it wins customers as planned in the first four months. Below is the record after four months. Each row is the customers who came in the same month, and the numbers are those still paying.

| Month signed up | New customers | After 1 month | After 2 months | After 3 months |
| --- | --- | --- | --- | --- |
| Month 1 | 20 | 17 | 15 | 15 |
| Month 2 | 20 | 18 | 16 |  |
| Month 3 | 20 | 17 |  |  |
| Month 4 | 20 |  |  |  |

An empty cell means that the time has not come yet. The original 100 customers are recorded separately. At the end of the four months there are 95, 92, 89 and 87 of them.

First look at the totals:

| Month | Customers at the start | Old customers lost | New customers lost | Monthly churn |
| --- | --- | --- | --- | --- |
| Month 1 | 100 | 5 | 0 | 5.0% |
| Month 2 | 115 | 3 | 3 | 5.2% |
| Month 3 | 129 | 3 | 4 | 5.4% |
| Month 4 | 142 | 2 | 5 | 4.9% |

Total churn is around 5% every month and looks steady. Now look at it by group:

| Period | Calculation | Churn | 95% confidence interval |
| --- | --- | --- | --- |
| New customers, first month | 8 of 60 people | 13.3% | 6% to 25% |
| New customers, second month | 4 of 35 people | 11.4% | 3% to 27% |
| New customers, third month | 0 of 15 people | 0% | 0% to 22% |
| Old customers, months 2 to 4 added up | 8 of 276 customer-months | 2.9% | 1% to 6% |

For the first month, the denominator is the 60 people of the first three groups, because the fourth has not been there for a full month yet. The 276 for the old customers is the number at the start of each of the three months added up: 95 + 92 + 89. A person who stays for three months counts three times.

Now it becomes visible: new customers leave most in their first two months, and old customers are fairly stable. The average of 5% hides this difference. So this company should first improve the first two months of new customers, and does not need to give all old customers a discount.

The sample is very small and the intervals are wide. The interval for new customers in their first month hardly overlaps with that of the old customers, so this difference is fairly credible. The 0% in the third month comes from only 15 people, and it does not mean that nobody leaves after three months.

### Why old customers are more stable

Customers who are not a good fit leave first, and those who stay were a better fit from the start. So the churn of one group usually falls year by year. The researchers Fader and Hardie analyzed the data of a subscription company: of one kind of customer only 63% stayed through the first year, 74% of those who were left went on in the second year, and by the twelfth year it was 95% ([paper from 2007, table 1](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/04/Fader_hardie_jim_07.pdf)).

This is useful in two ways. Do not use the churn of new customers in their first two months to estimate how long they will stay in all, because that puts the value of a customer too low. And do not be pleased just because total churn falls: if a company stops winning customers, only old ones are left, and total churn goes down by itself.

## Finding the reasons

### How to ask

Contact customers within a week of their leaving. The owner or someone who knows them should call; 10 minutes are enough. Ask about what happened, and not about feelings:

1. When did you last use it, and what for?
2. On which day did you decide to stop? What happened that day?
3. How are you handling this now?
4. When you started, what did you hope it would solve? How much of that did it solve in the end?

Look at the usage records before you call. If a customer says “too expensive” and the records show no login for six weeks, the real reason is more likely that they never got going with it. Price is the easiest reason to give, and the least likely to offend anyone.

You can put a multiple-choice question on the cancellation page, but treat the answers only as clues.

### Reasons for leaving and what to do about them

| Kind | How to confirm it | What to do |
| --- | --- | --- |
| Never got going | Setup not finished, or few logins | Shorten the steps from signature to first use, see [+@sec-p-delivery] |
| Used it, did not get the result they wanted | There are usage records, and the goal was not reached | Find out whether the product lacks something or too much was promised, see [+@sec-p-product] |
| Went to another company | They can name it and say why | Record on which point you lost, and add it up every quarter |
| Not worth the price | They use it often and still say it is expensive | Offer a smaller plan, do not simply give a discount, see [+@sec-p-pricing] |
| Payment failed | The charge was refused, and the customer never said they were leaving | Remind the customer to update the payment details, and charge again a few days later |
| No longer needed | Closed down, a change of staff, a change in the business | Cannot be won back. Ask for an introduction to others and stay in touch |
| Not a fit from the start | Not one of your target customers | Change the conditions for selecting customers in sales, see [+@sec-p-sales] |

Put each customer into only one main kind. Where the reason is not clear, write “unknown” and do not guess.

### Example: 25 customers who left

The company in the example lost 25 customers in four months, and has looked into the reason for every one:

| Reason | New customers | Old customers | Total |
| --- | --- | --- | --- |
| Never got going | 8 | 1 | 9 |
| Went to another company because a feature was missing | 2 | 3 | 5 |
| Payment failed | 1 | 3 | 4 |
| Not worth the price | 1 | 2 | 3 |
| No longer needed | 0 | 3 | 3 |
| Unknown | 0 | 1 | 1 |
| Total | 12 | 13 | 25 |

Of the 12 new customers who left, 8 never got going. This agrees with the conclusion from the table of groups. 9 out of 25 customers is 36%, with a 95% confidence interval of about 18% to 57%, so do not write that “a third of our customers leave for this reason”. But it is the most frequent reason, and that is enough to decide what to do first.

```{figure}
//| figure: cancellation-notes
//| label: fig-cancellation-notes
//| fig-cap: "The 25 customers who left in four months, one slip each, sorted by reason. The two papers at the top are an example of finding a reason and are not among the 25. Fictional numbers."
```

There are 4 failed payments. These customers did not decide to leave; their card had expired or reached its limit. This is the cheapest kind to deal with and should be done at the same time: write on the day the payment fails, try again over the next few days, and call after two weeks.

## What an improvement is worth

### For the company as a whole

Suppose that the company still wins 20 new customers a month, with a monthly gross margin of 70 euros per customer, a cost of 560 euros for a new customer (customer acquisition cost) and a fixed cost of 20,000 euros. The number of customers finally settles at “new customers per month ÷ monthly churn”:

| Monthly churn | Gross margin from one customer in all (€) | Customers in the end | Monthly profit in the end (€) |
| --- | --- | --- | --- |
| 3% | 2,333 | 667 | 15,467 |
| 4% | 1,750 | 500 | 3,800 |
| 5% | 1,400 | 400 | −3,200 |
| 6% | 1,167 | 333 | −7,867 |
| 8% | 875 | 250 | −13,700 |

When churn falls from 5% to 4%, there are in the end 100 more customers and 7,000 euros more a month, and the company goes from a loss to a profit. The break-even number of customers with churn also falls, from 477 to 421.

But it takes a long time to see this. In month 1, only 1 more customer stays, which is 70 euros more. In month 12 there are about 17 more customers and about 1,190 euros more a month, and over the 12 months it adds up to about 7,100 euros. So lower churn does not close a gap in cash three months from now. What to choose when cash is short is in question 3 of [+@sec-c-subscription].

### For one particular improvement

Use the same method to judge whether an improvement is worth making. An example: the company plans a 45-minute setup call with every new customer and hopes to cut churn in the first month from 13.3% to half of that.

- Of 20 new customers a month, about 1.3 more stay
- Finding 1.3 customers again would cost about 750 euros, and this is the money saved each month
- 20 calls take 15 hours, which is 525 euros at 35 euros an hour

The saving is larger than the cost, so it is worth trying. If the calls lower churn by only a quarter, the saving is only about 370 euros, not enough to pay for the time of the calls. So do it for one month first, record the share of customers who finish the setup, and then decide whether to go on.

### Do not rush to give discounts to keep customers

When customers want to cancel, the usual reaction is to offer a discount at once. This has two problems. People who would have stayed anyway learn to get a discount by canceling. And customers who never got going will not use the product with a discount either, and leave a few months later all the same.

Ask for the reason first, then choose what to do: help those who never got going to finish the setup; let those who do not need it for now pause for one to three months; move those with little usage to a smaller plan.

Canceling should be simple. Standing in the way of customers who want to leave only brings complaints and disputes over refunds. For consumers, some countries also have explicit rules. As of December 2026, for example, Germany requires that a website on which paid long-term contracts can be concluded also has a clear cancellation button ([Section 312k of the German Civil Code (BGB)](https://www.gesetze-im-internet.de/bgb/__312k.html)). This applies only to consumer contracts. In standard contracts for consumers in Germany, the first contract period also may not be longer than two years, and after an automatic renewal customers must be able to end the contract at any time with at most one month’s notice ([Section 309 No. 9](https://www.gesetze-im-internet.de/bgb/__309.html)). Rules change; have a local lawyer confirm before you change a contract or the way customers cancel.

## How to judge

### Look at retention with two numbers

**Monthly churn** looks at the number of customers. **Net revenue retention** looks at the amount of money, and includes old customers who move to a larger plan, move to a smaller one, or leave:

net revenue retention = revenue from old customers in this period ÷ revenue from the same group of customers in the same period last year

An example: 100 customers of a year ago paid 10,000 euros a month at the time. With 5% leaving each month, only 54 are left after a year, and they pay 5,400 euros. Some of them have moved to a larger plan and pay 600 euros a month more. Net revenue retention is 6,000 ÷ 10,000 = 60%. Revenue from new customers is not included. A number above 100% means that revenue would grow even without new customers.

Numbers to compare with: in the 2026 survey by the research firm SaaS Capital, among software companies without outside investors and with annual subscription revenue of 3 million to 20 million dollars, the median net revenue retention was slightly above 100%; the median gross revenue retention, which leaves out moves to larger plans, was about 90% ([survey](https://www.saas-capital.com/?p=2170)).

These companies answered voluntarily, are much larger, and usually have larger customers as well. The company in the example has a gross revenue retention of only 54%. The gap is large, but it sells to small businesses for only 100 euros a month, so the two cannot be compared directly. The comparison is useful as a reminder: 5% a month does not sound like much, and over a year it means losing nearly half of the customers.

### Which kind to deal with first

| What you see | What to do first |
| --- | --- |
| New customers leave clearly more often in their first two months | Change how they begin to use the product, and check what sales promises and whom it selects |
| Churn of old customers suddenly rises | Look at recent changes: a higher price, a breakdown, a new competitor, a change of support staff |
| Customers from one channel leave more often | Work out again with this channel’s own churn whether winning customers there is worth it |
| Churn in a month is above critical churn | Pause paying for new customers and look for the reasons first |
| Failed payments are more than 10% of the customers lost | Fix the billing and the reminders first; this works fastest |

critical churn = monthly gross margin per customer ÷ cost of a new customer; in the example 70 ÷ 560 = 12.5%. The “10%” in the last row is a starting point suggested by this book. There is no accepted standard.

### What small numbers cannot show

When a company has 100 customers, it is mostly chance whether 5 or 3 of them leave. If 5 of 100 leave, true churn may lie between 1.6% and 11.3%.

To confirm reliably with statistics that churn has fallen from 5% to 4% takes about 6,700 “customer-months” before the change and as many after it, where one customer staying for one month counts as one. This company has about 155 customers after four months and would have to wait three and a half years before and after. So a small company cannot tell from churn whether an improvement works. It can look instead at numbers that appear earlier and are more plentiful:

- The share of customers who finish the setup within 7 days of signing
- The share of customers still using the product in week 2 and week 4
- The number of customers who have not logged in for 14 days in a row; contact them one by one every week
- The number of customers who reported a problem last month that has not been solved yet

These numbers change within a few weeks. They are only clues, and after a few months you still have to confirm with the table of groups that customers really stay.

## Churn you do not see

- **Customers who pay by the year**. Until the contract ends they do not appear in churn, although they may have stopped using the product long ago. Count them separately, with the customers whose contracts end in the month as the denominator. Look at the usage records 60 days before the end and get in touch once
- **Customers who moved to a smaller plan**. They are still there and pay half as much. The number of customers alone does not show it
- **Large customers**. If 1 of 10 customers leaves, churn is 10%. If this one brings 40% of revenue, the effect is quite different. The share of revenue from the largest customer is discussed in [+@sec-p-risk]

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Looking only at total churn | You cannot see whether new or old customers are leaving | Update the table of groups every month |
| Putting new customers in the denominator | The more customers you win in the month, the lower churn appears | Use only the customers at the start of the month |
| Taking “too expensive” as the final reason | You lower the price and customers still leave | Compare with the usage records, and ask what happened on the day they stopped |
| Keeping everyone with discounts | You receive less money and have not removed the cause | Deal with each kind in its own way |
| Interviewing only customers who stayed | You do not hear the reasons for leaving | Contact every customer who leaves once |
| Announcing success after one better month | Chance is taken for an improvement | Look at the share who finish the setup first, then at three months of the table of groups |
| Winning even more customers while churn is high | You spend more to get more customers who soon leave | Deal with the first two months first |

## Decision exercises

1. **Compare two groups**: channel A brought 200 customers, and 10 left in the first month. Channel B brought 40, and 2 left. Can you say that the customers of both channels are equally stable?
2. **Choose one thing**: next month the company can do only one of two things: develop the feature that customers who left asked for, which takes one engineer two months, or improve the setup for new customers, which takes two weeks. Judge with the 25 lost customers of the example.
3. **After winning customers has stopped**: a company has won no new customers for half a year, and monthly churn has fallen from 5% to 3%. The owner says that the product has become better. What do you think?

### Answers

1. **You cannot be sure**. Churn is 5% in both groups, but the 95% confidence intervals are about 2% to 9% and 1% to 17%. There are too few data for channel B, and its true churn may be much higher than that of A. Go on recording, and for now do not spend more on B because of this.
2. **Change the setup first**. 9 customers never got going, and 5 went to another company because a feature was missing, and these 5 do not necessarily want the same feature. The setup also takes only about a quarter of the time. When it is done, put the requests of those 5 on the list of features, see [+@sec-p-product].
3. **There is not enough evidence**. Without new customers only old ones are left, and those who were not a good fit have already gone, so churn falls by itself. You have to compare customers at the same stage, for example old customers from month 6 to month 12, and see whether more of this year’s group stayed than of last year’s.

## Your own numbers

The table of groups:

| Month signed up | New customers | After 1 month | After 2 months | After 3 months |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

The last 10 to 20 customers who left:

| Kind of reason | Number | Evidence | What to do | Person responsible and date of check |
| --- | --- | --- | --- | --- |
| Never got going |  |  |  |  |
| Did not get the result they wanted |  |  |  |  |
| Went to another company |  |  |  |  |
| Not worth the price |  |  |  |  |
| Payment failed |  |  |  |  |
| No longer needed |  |  |  |  |
| Not a fit from the start |  |  |  |  |

**Done when**: you have a table of groups for the last three months, the reasons for leaving of at least 10 recent customers sorted by kind, and what to do about each kind. You have chosen the kind to deal with first and written down the expected result and the date you will check it. If fewer than 10 customers have left so far, look into all of them.
