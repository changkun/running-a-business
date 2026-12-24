---
status: done
synopsis: "List the suppliers whose failure would affect customers, compare total cost, settle the terms on price increases and leaving, set usage caps and renewal reminders, and test a real change for the most critical one."
---
# Suppliers and Purchasing {#sec-p-suppliers}

The aim is to control total cost and to stay able to change suppliers. At the end of this chapter you will have a table of suppliers that says for each how many days it takes before customers are affected if it stops, how soon you can replace it, and by which day you have to decide whether to renew. You will also have a plan for replacing the most critical one, tested once in practice.

It rests on two principles: when the other side knows that you cannot replace it, it has the advantage in talks about the price ([+@sec-competition]); and for things that rarely happen but cost a lot, spend a little on preparation before they happen ([+@sec-uncertainty]).

The first list takes about an hour. After that, update it every quarter.

## What you need

- Bank payments and credit card statements of the last three months, added up by payee
- The terms of all contracts and online subscriptions, above all their length, renewal and cancellation
- The main steps of your product or service, and whose things you use at each step
- The contact person at each supplier, and who holds the account

Start the list from the payment records, and do not rely on memory. Many small subscriptions that are charged automatically show up only on the statements. Add those that charge nothing as well: a free map, open-source software, a friend who helps out. When they stop, customers are affected just the same.

## Steps

1. **List the suppliers whose failure for one day would affect customers**
2. **Compare total cost**: price, migration, training and time for managing it
3. **Settle the payment terms, the conditions for price increases and the conditions for leaving**
4. **Prepare a replacement for the most critical one**, and test it once in practice

## The table of suppliers

Estimate two numbers of days for each supplier:

- **Days until customers are affected**: it stops today; on which day do customers notice?
- **Days to replace it**: from starting to look today until the new one works properly

The second number minus the first is the number of days customers are affected. Deal with those above zero, from the largest gap to the smallest.

### A worked example

The invented subscription software company has 100 customers and charges 100 euros a month; its background is in [+@sec-c-subscription]. It uses an AI model to process customers’ content. The variable cost there is 30 euros per customer. Here it is assumed that 20 euros of it are for the model, 8 euros for the cloud servers and 2 euros for payments. The 5,000 euros a month of fixed cost without wages are also split into particular suppliers:

| Supplier | Per month (€) | Days until customers are affected | Estimated days to replace | Gap |
| --- | --- | --- | --- | --- |
| Model supplier | 2,000 | Same day | 3 | 3 |
| Cloud servers | 800 | Same day | 20 | 20 |
| Payment company | 200 | 30, at the next charge | 15 | None |
| Office | 2,500 | Not affected | 60 | None |
| Tax adviser | 400 | Not affected, but tax returns have deadlines | 30 | Depends on the deadline |
| Email and support tools | 400 | 2 | 5 | 3 |
| Insurance | 400 | Not affected | 30 | None |
| Bookkeeping software | 100 | Not affected | 20 | None |
| Office supplies and other, including depreciation of computers | 1,200 | Not affected | Varies | None |
| Total | 8,000 |  |  |  |

The office gets the most money, but it does not affect customers. The cloud servers account for only 10% of the payments to suppliers, yet they have the largest gap. If you rank by amount alone, your attention goes to the wrong place.

The second table keeps track of dates and money:

| Supplier | Term and renewal | Notice needed to cancel | Latest day to decide | How it charges |
| --- | --- | --- | --- | --- |
| Model supplier | Monthly | At any time | Not needed | By usage, no cap |
| Cloud servers | Monthly | 30 days | Every month | By usage, with an alert |
| Email and support tools | Until 2027-12-31, renews automatically for 12 months | 90 days | 2027-10-02 | Fixed |
| Insurance | Until 2027-06-30, renews automatically for a year | 3 months | 2027-03-31 | Fixed |

The two tables show three things at once: replacing the cloud servers takes too long, the model has no usage cap, and the decision about the support tools is due by October 2.

## Dates of automatic renewal

The support tools cost 400 euros a month. If you miss October 2, you pay for another 12 months, 4,800 euros in all, even if you no longer use them.

- On the day you receive the contract, work out the latest day to decide and enter it in the table and the calendar
- Set a reminder another 30 days earlier, September 2 in the example, to leave time for comparing and negotiating
- If you are not sure whether you will go on using it, send the notice of cancellation on time and go on talking. Many suppliers offer a discount only at this point
- Give notice in the way the contract requires, and keep proof that the other side received it

```{figure}
//| figure: renewal-calendar
//| label: fig-renewal-calendar
//| fig-cap: "The latest day to decide about the support tools, on the calendar of 2027. Choose another notice period, and the dates move with it. Fictional numbers."
```

## Usage caps

A service that charges by usage is usually cheap, but when something goes wrong there is no upper limit. In the example the model costs 67 euros a day on average. Suppose that a mistake in one customer’s program makes it send the same requests over and over from Friday evening. Usage rises to 40 times the normal level, and nobody notices until Monday morning:

| Situation | Cost of three days (€) |
| --- | --- |
| Normal | 200 |
| Mistake, no cap | 8,000 |
| Mistake, stops at 200 euros a day | 600 |

8,000 euros are more than the company’s entire gross margin from 100 customers in a month, 7,000 euros. So every service that charges by usage needs three limits:

1. **Alert**: at 1.5 times the normal level, a message goes to the person responsible
2. **Hard cap**: at 3 times the normal level, it stops automatically, and a person decides whether to go on
3. **Cap per customer**: a mistake at one customer does not affect the others

A hard cap has its price too: when many customers do use the service at the same time, it stops. So write down who can raise it at night. Some suppliers only send alerts and do not stop automatically, and then you have to build it into your own program. Once it is set, test it to see whether it stops.

## Compare total cost

A low quote is not necessarily cheap. Add up four items and compare them over the same period:

- **Price**: calculated with your real usage, plus setup fees, minimum charges and charges for extra usage
- **Migration**: the cost of moving data, changing programs and running the old and the new supplier side by side
- **Training**: the additional time employees need until they know it
- **Time for managing it**: the hours per month for checking bills, contacting the supplier and dealing with problems

In the example, another model supplier, B, quotes 1,400 euros a month, 30% less than the present one, A. The migration takes 120 hours, including changes, tests and training. At 50 euros an hour, that is 6,000 euros. Running both side by side for a month costs another 1,400 euros. B has fewer tools, so it takes 3 more hours a month, or 150 euros.

| Period | A (€) | B (€) | B compared with A |
| --- | --- | --- | --- |
| 12 months | 24,000 | 26,000 | 2,000 more |
| 24 months | 48,000 | 44,600 | 3,400 less |
| 36 months | 72,000 | 63,200 | 8,800 less |

Changing to B saves a net 450 euros a month, so it takes about 16 months to get back the 7,400 euros for moving. Prices of this kind of service change fast, and nobody knows what they will be in two years. The owner decides not to change just to save money, but takes B’s quote to A and negotiates. If A lowers its price to 1,700 euros, changing to B saves a net 150 euros a month, and moving is worth even less.

In talks about the price, your words carry weight only if you can replace the other side. So the test in the next section also helps you negotiate.

## Test a real change once

A plan for changing that has never been tried is only a guess. For the most critical supplier, test it once in this order:

1. Write down what counts as a successful replacement, and how many days it may take at most
2. Choose a small part of the real work and give it to the replacement
3. Start the clock from zero: open an account, sign the agreement, make the changes, test
4. Compare with the standard, and write down how many days it took and where it got stuck
5. Fix what got stuck, write the steps down on one page, and keep it where you can open it even when the main supplier is down

The company in the example tested B. It picked 100 real tasks from the last month at random, took out the customers’ names, and had both A and B do each of them. The same person judged whether they were correct, without knowing which supplier had done which. Written down in advance: B has to get at least 90 right before it can serve as a replacement in an emergency.

| Supplier | Correct | 95% confidence interval |
| --- | --- | --- |
| A | 94 | 87% to 98% |
| B | 91 | 84% to 96% |

B passed. The intervals overlap, so you cannot say that B is certainly worse, but you cannot say that the two are the same either.

The time was the more useful result. The estimate had been 3 days for the change; it took 9: 4 days to sign the data processing agreement, 3 days to rewrite the instructions for the model, and 2 days for tests. If A stopped, customers would be without the main feature for 9 days.

So the company did three things: it signed the agreement with B right away, it keeps a set of instructions written for B, and it gives B 5% of the tasks every day. In the second test the switch took only half a day. The price is looking at one more set of results every day and repeating the test every quarter.

The gap for the cloud servers is larger, but a complete move is too expensive just for a test. The company takes a cheap step first: every day it backs up its data to another supplier, and every quarter it restores them from the backup and writes down how many hours that takes. First make sure that no data are lost, then shorten the time for the change.

## When only one supplier can deliver

Some things only one supplier can make, for example parts made to your drawings. One study used natural disasters to examine this kind of dependence: after a supplier had been hit, the output of its customers fell clearly, and the more specialized the things supplied, the larger the fall ([Barrot and Sauvagnat, 2016, abstract](https://ideas.repec.org/a/oup/qjecon/v131y2016i3p1543-1592..html)). There are no such data for small companies, but the reasoning is the same: it is hard to find a replacement quickly for something specialized.

| What to do | Suited to | Cost |
| --- | --- | --- |
| Keep more stock | Things that do not spoil or go out of date | Ties up cash and space |
| Give a small part to a second supplier | The second one can do it, only at a higher price | A higher unit price, and one more supplier to manage |
| Change to something standard | The product can be changed slightly | A one-time cost for design |
| Obtain the rights to drawings, molds or code | The other side might go out of business | Negotiation, sometimes a payment |
| Accept the risk, and write down how you will tell customers if supply stops | The loss is not large | You bear it yourself when it happens |

Look at the finances of this supplier once a year. The method is in [+@sec-p-reports].

## Contract terms to negotiate

You do not have to negotiate with every supplier. Begin with those that have a large gap, and with the three that you pay the most in a year.

| Term | What to make clear | Why |
| --- | --- | --- |
| Payment terms | How many days after the invoice, and whether you can pay monthly | If you pay a year in advance and the other side fails, the money may be lost |
| Price increases | How much at most, how much notice, whether you can leave early because of it | Otherwise you can only accept |
| Term and renewal | Whether it renews automatically, how much notice you need to cancel | See the example above |
| Outages and service level | How soon they respond, how long an outage has to last before you pay less or can leave | It has to match what you promise your customers, see [+@sec-p-delivery] |
| Leaving | In which format you get your data back, for how long you can get them, whether there is a charge | Decides how many days a change takes |

If you promise customers that the service will be back the same day and your supplier only promises to respond within three days, you bear the difference.

Payment in advance sometimes gets you a discount. First look at your own cash, then at how reliable the other side is. The calculation is in [+@sec-p-cash].

### The right to leave a cloud service

As of December 2026, there is a law that helps customers who buy cloud services and online software in the European Union to change suppliers. The Data Act has applied since September 12, 2025. It requires the contract to say that the notice period for changing suppliers is at most two months, that the transition period is generally at most 30 days, and that after this you have at least another 30 days to retrieve your data. From January 12, 2027, suppliers may no longer charge anything for switching; until then they may charge only their cost ([(EU) 2023/2854, Articles 25 and 29](https://eur-lex.europa.eu/eli/reg/2023/2854/oj)). There are exceptions for services whose main functions were built specially for one customer, and for versions provided only for testing (Article 31).

This law may be loosened. The European Commission proposed changes in November 2025, and the Council of the European Union settled its negotiating position on October 21, 2026: for contracts signed on or before September 12, 2025, if the supplier is a small or medium-sized company, or if most of the functions were adapted for this customer, none of the rules on switching would apply any longer except the end of switching charges. Infrastructure such as cloud servers is not covered by the loosening. The position also says that contracts with a fixed term may provide for a reasonable fee for ending early ([Council document 14756/26](https://data.consilium.europa.eu/doc/document/ST-14756-2026-INIT/en/pdf)). As of December 2026 the changes have not been adopted, and the rules of the last paragraph still apply. Do not rely on the law alone. Put the notice period, the way to retrieve your data and the fee for ending early into the contract.

This law applies to you as well. A company that sells online software to customers in the EU has to let its customers leave with their data in the same way. Have a local lawyer look at your contract before you change it.

When a supplier processes your customers’ personal data for you, the European Union requires a separate data processing agreement ([Article 28 GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). This is exactly what took 4 days in the example, so sign it early. The rules on data in other countries are in [+@sec-t-markets].

## Suppliers of AI models

They differ from other suppliers in three ways: old models are shut down, prices and quality change often, and the same instructions have to be rewritten for a different supplier.

A shutdown is announced in advance, but not long in advance. As of December 2026, Anthropic promises at least 60 days’ notice for publicly released models ([explanation](https://platform.claude.com/docs/en/about-claude/model-deprecations)). OpenAI gives at least 6 months for models in general release, while for preview versions it may be only about two weeks ([explanation](https://developers.openai.com/api/docs/deprecations)). So do not build features for customers on a preview version, and have the shutdown notices sent to a mailbox that somebody reads.

If the cost of the model doubles, the gross margin per customer in the example falls from 70 to 50 euros, which is 2,000 euros a month less with 100 customers. How to record the cost for each customer, and how to tie the price to usage, is in [+@sec-t-ai].

## How to judge

| Number | How to calculate it | How to use it |
| --- | --- | --- |
| Largest supplier’s share of cost | Money paid to it ÷ all costs of the month | How much less profit is left if it raises its price by 20% |
| Days needed for a change | Days measured in a real test; if there was none, mark it as an estimate | Compare with the days until customers are affected |

In the example the office gets the most money, 2,500 ÷ 23,000 = 11%, without the spending on new customers. Among the suppliers that affect customers, the largest is the model supplier, with 9%. Look at both: the first is for talks about the price, the second for preparing a replacement.

| Situation | What to do |
| --- | --- |
| The gap is more than a week | Prepare a replacement this quarter, and test it once |
| The gap is between a day and a week | Prepare a replacement this year, and test it once |
| The gap is less than a day, or you can change before customers are affected | Repeat the test every quarter for the most critical one; check the number of days every quarter for the others |
| Customers are not affected, but you pay a lot in a year | Compare two quotes every year |
| Customers are not affected, and you pay little | Only watch the renewal date |
| Nobody has used it for three months | Cancel |

When there is not enough cash, wages, social security and taxes withheld come first. Among the suppliers, pay those with a large gap first, contact the others yourself, and discuss paying in installments. The order of payments is in @sec-p-cash.

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Comparing only the unit price | What you save does not pay for the move | Compare total cost over 12 and 24 months |
| Not knowing the day of automatic renewal | You pay another year for something you do not use | Enter it in the calendar on the day you sign |
| Paying by usage without a cap | One weekend uses up a month’s gross margin | Set an alert and a hard cap, and test them once |
| Taking the name of a second supplier for a replacement | Only in an emergency do you find out that it takes two weeks | Test with real work, and time it |
| An account registered in one employee’s name | Nobody can get in once they have left | Use a company email address, and have at least two people who can log in |
| Keeping the backup with the same supplier | When it is down, you cannot get the backup either | Keep the backup with another supplier, and restore it once a quarter |
| Having two suppliers for everything | Twice the time for managing them | Prepare a replacement only where the gap is large |

## Decision exercises

1. **Compare total cost**: software A costs 300 euros a month and is in use now. Software B costs 200 euros a month, 2,500 euros for the move and 800 euros for training, and takes 1 more hour a month to manage, counted at 50 euros. The contract runs for two years. Do you change?
2. **The only supplier of a part**: a small factory uses 40 special parts a week at 25 euros each, and each part brings a gross margin of 35 euros. Changing suppliers takes 8 weeks, and the present stock lasts 2 weeks. It can keep another 6 weeks of stock, or give 20% to a second supplier, at 2 euros more per part and a testing fee of 1,500 euros. How do you choose?
3. **Make a table**: make a table of your own suppliers with cost, renewal date and notice period. Which one has the largest gap?

### Answers

1. **Do not change**. Over two years A costs 7,200 euros. B costs 4,800 + 2,500 + 800 + 1,200 = 9,300 euros, 2,100 euros more. It seems to save 100 euros a month, but after the time for managing it only 50 euros are left, and it takes 66 months to get back the 3,300 euros for the move and the training. You can use B’s quote to ask A for a lower price. If the reason for changing is that A is about to stop its service, that is a different matter.
2. **First keep more stock, then try the second supplier**. If supply stops for 6 weeks, the factory loses 6 × 40 × 35 = 8,400 euros of gross margin. Another 6 weeks of stock tie up 6 × 40 × 25 = 6,000 euros in cash, but this stock can be used up later, and the real cost is storage and the risk that the parts go out of date. The second supplier costs an additional 416 × 2 + 1,500 = 2,332 euros in the first year. That buys a lasting replacement and one more party to negotiate prices with. A company short of cash keeps 3 more weeks of stock first, and pays only the testing fee, to make sure that the second supplier can make the part.
3. **Check three points**: whether the table was made from the payment records; whether every supplier has a latest day to decide or is marked as monthly; and whether the days to replace are an estimate or were tested. For the one with the largest gap, put the date of a test into the plan for this quarter.

## Your own numbers

| Supplier | Cost per month | Days until customers are affected | Days to replace | Estimated or tested |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

| Supplier | End of term and renewal | Notice needed to cancel | Latest day to decide | Usage cap |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

Plan for replacing the most critical supplier:

| Item | Content |
| --- | --- |
| Replacement |  |
| What counts as success |  |
| Date of the test and days it took |  |
| Where it got stuck, and what has been changed |  |
| Date of the next test |  |

**Done when**: you have a table of suppliers with cost, renewal date and notice period for each, and the latest days to decide are in your calendar. Every service that charges by usage has a cap. For the most critical supplier, you have tested a real change once and written down how many days it took.
