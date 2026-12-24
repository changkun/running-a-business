---
status: done
synopsis: "Why scale changes profit: from fixed cost follow the break-even number of customers, how sensitive profit is to revenue, and where economies of scale come from. You will be able to judge whether one more item of fixed spending is worth it."
---
# Fixed Cost and Scale {#sec-fixed}

This chapter answers one question: when the number of customers changes, why does profit change faster? The answer is that some spending does not change with the number of customers and has to be carried by all of them together. With too few customers it cannot be carried, and the company loses money. With enough of them, most of the additional revenue turns into profit. How to work out your own break-even number of customers each month is in [+@sec-p-unit].

## Starting facts

This chapter uses one fact: resources are limited.

Once a company has signed the lease for an office or hired an engineer, that money is committed. It has to be paid whether many customers come or few. It can no longer be used for anything else, so it has to come back from what customers pay.

## Derivation

### Step 1: divide costs into two kinds

- **Variable cost**: one more portion for each additional customer, such as payment fees and servers paid by usage
- **Fixed cost**: stays the same while the number of customers moves within a certain range, such as rent, accounting fees and the wages of developers

“Fixed” has two limits. One is time: a lease runs out after a year, so a cost that is fixed within one year can be changed within three. The other is range: the same office has room for 10 people and not for 40. So whoever calls a cost fixed has to say over what time and within what range.

### Step 2: write down the profit

The monthly revenue from each customer minus that customer’s variable cost is called the gross margin per customer. Let m be the monthly gross margin per customer, n the number of customers and F the monthly fixed cost:

monthly profit = n × m − F

With no customers, the company loses F. Each additional customer reduces the loss by m.

The example in this chapter is an invented subscription software company: the price is 100 euros a month, the variable cost 30 euros, the gross margin 70 euros, and the fixed cost 20,000 euros a month. What it costs to win new customers is left out for now.

| Customers | Total gross margin (€) | Monthly profit (€) |
| --- | --- | --- |
| 0 | 0 | −20,000 |
| 100 | 7,000 | −13,000 |
| 200 | 14,000 | −6,000 |
| 286 | 20,020 | 20 |
| 400 | 28,000 | 8,000 |

### Step 3: the break-even point

When profit is zero, n × m = F. So:

break-even number of customers = monthly fixed cost ÷ monthly gross margin per customer

20,000 ÷ 70 = 285.7. There is no such thing as a fraction of a customer, so it is rounded up to 286. With 285 customers the company still loses 50 euros a month.

This number assumes that customers never leave. If some leave every month, the company has to spend money on finding new ones just to stay where it is. Let c be the share that leaves each month, the monthly churn, and k what it costs to win a new customer, also called the customer acquisition cost. Spread over the existing customers, each has to carry c × k a month for replacing those who leave. Take this off the gross margin first:

$$
n = \frac{F}{m - c\,k}
$$

This company loses 5% of its customers a month, and a new customer costs 560 euros. 5% × 560 = 28 euros, which leaves 42 euros of gross margin, and the break-even number of customers becomes 20,000 ÷ 42 = 476.2, rounded up to 477. Churn raises the number of customers needed to break even by about two thirds.

If c × k is equal to or larger than m, the denominator is zero or negative. Then no number of customers is enough to break even, because the gross margin of each customer does not even pay for replacing those who leave. This is the same condition as the critical churn in [+@sec-unit].

### Step 4: how much fixed cost each customer carries

Dividing the fixed cost by the number of customers gives the part that each one carries. With the variable cost added, this is the full cost of serving one customer:

| Customers | Fixed cost carried by each customer (€) | With the variable cost of 30 euros added (€) |
| --- | --- | --- |
| 100 | 200.0 | 230.0 |
| 200 | 100.0 | 130.0 |
| 400 | 50.0 | 80.0 |
| 800 | 25.0 | 55.0 |
| 1,600 | 12.5 | 42.5 |

Three things follow:

- **With few customers, a normal price does not cover the full cost**. With 100 customers the full cost of each is 230 euros, and the price is 100 euros. This does not show that the price is too low, only that there are not yet enough customers. At a price of 230 euros there would be even fewer
- **The gain gets smaller and smaller**. Each time the number of customers doubles, the fixed cost that each carries is halved. Going from 100 to 200 saves 100 euros per customer; going from 800 to 1,600 saves only 12.5 euros
- **The cost never falls below the variable cost**. However many customers there are, each still costs at least 30 euros. A company with a high variable cost can save only a limited amount by growing

This is where the long-run floor of the price in [+@sec-value] comes from: in the short run it is the variable cost, and in the long run the fixed cost carried by each customer is added, which depends on the number of customers.

### Step 5: operating leverage

Fixed cost does not change with revenue. So beyond the break-even point, a small rise in revenue raises profit a lot, and a small fall in revenue lowers it a lot. Fixed cost turns a change in revenue into a larger change in profit. This effect is called operating leverage.

How many times larger can be derived. Suppose the number of customers rises by 10%. Total gross margin also rises by 10% and fixed cost stays the same, so all of the additional gross margin becomes profit. Divide it by the old profit:

degree of operating leverage = total gross margin ÷ profit

With 400 customers, total gross margin is 28,000 euros and profit 8,000 euros, so the degree is 3.5. If the number of customers rises by 10%, profit rises by 35% to 10,800 euros. If the number of customers falls by 10%, profit also falls by 35%, to 5,200 euros.

The closer to the break-even point, the higher the degree:

| Customers | Total gross margin (€) | Profit (€) | Degree of leverage |
| --- | --- | --- | --- |
| 300 | 21,000 | 1,000 | 21.0 |
| 400 | 28,000 | 8,000 | 3.5 |
| 600 | 42,000 | 22,000 | 1.9 |
| 1,000 | 70,000 | 50,000 | 1.4 |

So the profit of a company that has only just become profitable is the least stable. If the company with 300 customers loses just 15 of them, its profit is gone.

The inverse of the degree has a direct use: it says by how much the number of customers can fall before the company makes a loss. With 400 customers, 1 ÷ 3.5 is about 29%. This share is called the margin of safety. It applies only to a fall in the number of customers. If the price is cut, the variable cost does not fall with it and there is less room: with 400 customers, a price cut of 20% wipes out the whole profit of 8,000 euros.

### Step 6: two cost structures compared

The same work can often be done in two ways: hire people and pay them a fixed wage every month, or give it to an outside company and pay per customer. The first has a high fixed cost, the second a high variable cost.

Suppose there are two companies, A and B, both with a price of 100 euros:

|  | A: in-house | B: outsourced |
| --- | --- | --- |
| Monthly fixed cost (€) | 20,000 | 8,000 |
| Variable cost per customer (€) | 30 | 60 |
| Gross margin per customer (€) | 70 | 40 |
| Break-even number of customers | 286 | 200 |
| Profit with 400 customers (€) | 8,000 | 8,000 |
| Degree of leverage with 400 customers | 3.5 | 2.0 |

With 400 customers the two earn the same. As soon as the number of customers changes, the difference shows:

| Customers | A’s profit (€) | B’s profit (€) |
| --- | --- | --- |
| 280 | −400 | 3,200 |
| 320 | 2,400 | 4,800 |
| 400 | 8,000 | 8,000 |
| 480 | 13,600 | 11,200 |
| 600 | 22,000 | 16,000 |

```{figure}
//| figure: operating-leverage
//| label: fig-operating-leverage
//| fig-cap: "Monthly profit under two cost structures, in thousands of euros. A has the higher fixed cost and the steeper line: it earns more with many customers and loses more with few. The colored dots are the two break-even points, the black dot is the number of customers at which both earn the same. The sliders change the fixed cost and the gross margin per customer of both companies. Invented example."
```

The point where the lines cross can be calculated directly: A pays 12,000 euros more fixed cost a month and saves 30 euros per customer, and 12,000 ÷ 30 = 400 customers. Below 400, outsourcing is cheaper; above 400, doing the work in-house is cheaper.

Which structure to choose therefore depends on how sure you are of the number of customers. When the outlook is uncertain, the structure with the higher variable cost is safer, because spending falls along with the number of customers. Once the number of customers is steadily above the crossing point, change it into fixed cost.

### Step 7: fixed cost rises in steps

Step 2 assumed that the fixed cost is always 20,000 euros. In reality, the people and equipment a company has can serve only so many customers. Once that limit is reached, it has to hire another person or buy another machine, and fixed cost jumps up.

Suppose the people this company has can serve at most 400 customers. One more, and it needs another support person, at 4,200 euros a month.

| Customers | Fixed cost (€) | Monthly profit (€) |
| --- | --- | --- |
| 400 | 20,000 | 8,000 |
| 401 | 24,200 | 3,870 |
| 460 | 24,200 | 8,000 |

Crossing this step first cuts profit by more than half. The company then needs 4,200 ÷ 70 = 60 more customers to get back to where it was. So before you add an item of fixed spending, work out two numbers: how many new customers it takes to earn it back, and how long it will be before they come.

In the other direction, fixed cost does not go down a step by itself when customers leave. As long as the lease has not run out and the employee has not left, the money has to be paid. A study of 7,629 American companies over 20 years found that when sales rise by 1%, selling and administrative costs rise by 0.55% on average; when sales fall by 1%, these costs fall by only 0.35% ([Anderson, Banker and Janakiraman, 2003, abstract](https://ideas.repec.org/a/bla/joares/v41y2003i1p47-63.html)). Later studies found effects of a different size. Costs are easy to add, and somebody has to decide to take them away.

### Step 8: where economies of scale come from

When output or the number of customers rises and the cost of each unit falls, this is called economies of scale. The most common kind was derived above. There are four sources in all:

- **Fixed cost is carried by more customers**. This is what step 4 showed. Software, medicines and films belong here: they are expensive to develop, and selling one more copy costs almost nothing
- **Large equipment takes less material**. When the side of a cube-shaped container is doubled, its surface becomes 4 times as large and its volume 8 times. Material goes roughly by surface, so the material per unit of volume is halved. Chemical plants, warehouses and cargo ships all make use of this
- **Buying more gets a lower price**. One large order costs a supplier less to handle than ten small ones, so the supplier is willing to pass on part of the saving
- **Repetition builds skill**. The more often a job has been done, the less time it takes and the fewer mistakes are made. This depends on how much has been done in total so far, and not only on the present scale

Where fixed cost is carried by more customers, two situations have to be told apart. A restaurant has only three in ten of its seats taken; if the number of guests doubles, the rent carried by each is halved. This is filling seats that are already there. It ends once the restaurant is full, and a small one can do it too. The other situation is a larger restaurant whose cost per guest, when full, is still lower than that of a full small one. Only a large company has this second advantage, and it is the one to look at when you judge whether scale can keep competitors out. Software has almost no limit on seats: the more customers there are, the less of the development cost each one carries.

Growing also adds costs. Among 5 people there are 10 possible pairs, among 10 people 45, among 20 people 190. For work that people have to discuss with each other, the time spent on coordination grows faster than the number of people. A company that has become larger therefore needs division of labor, delegation and rules to reduce what has to be discussed, and these cost money themselves. At some size, the added cost of coordination is larger than what is saved by sharing, and growing further no longer makes things cheaper.

Whether economies of scale can keep competitors out is another question, see [+@sec-competition].

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are, and assumes that the company already makes a profit.

| Quantity that rises | Break-even number of customers | Profit | Degree of leverage |
| --- | --- | --- | --- |
| Number of customers | unchanged | rises | falls |
| Price | falls | rises | falls |
| Variable cost per customer | rises | falls | rises |
| Fixed cost | rises | falls | rises |
| Monthly churn | the number that takes churn into account rises | falls gradually | rises gradually |

For the same percentage change, the price has the largest effect. When the price goes from 100 to 120 euros, up 20%, the gross margin goes from 70 to 90 euros, up 29%, and the break-even number of customers falls from 286 to 223. A price cut of 10% works the other way: the break-even number rises to 334.

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| Fixed cost does not change within the range discussed | People or equipment reach their limit | Calculate in sections, with a break-even number of customers for each step |
| Every customer has the same gross margin | There are several plans, or large and small customers differ a lot | Take an average weighted by type of customer. Calculate again when the mix changes |
| The price does not depend on the number of customers | More customers can be had only by cutting the price | Use the gross margin after the cut for all customers, not only for the new ones |
| Costs can be divided into two kinds | Electricity, support and similar costs are partly fixed and partly variable | Split them in two: a basic part per month and a part that rises with usage |
| The company is past its break-even point | The company is making a loss | The degree of leverage means nothing. Ask directly by how much each additional customer reduces the loss |
| Revenue arrives in the same month | Customers have time to pay | Break-even is only about profit. Whether the bills can be paid is a question of cash |

The last row is the one most easily overlooked. A company that would later have reached its break-even number of customers can also run out of cash before it gets there.

## Links to the other principles

- **@sec-value**: the fixed cost carried by each customer decides the floor of the price in the long run
- **@sec-competition**: economies of scale are one of the conditions that make it hard for others to enter
- **@sec-unit**: the gross margin per customer comes from that chapter. When it is negative, more customers only make the loss larger
- **@sec-cash**: fixed cost has to be paid on time every month, while revenue may arrive late
- **@sec-uncertainty**: adding fixed cost is a decision that is hard to undo, so look at the worst case first

## Check yourself

1. A company has a fixed cost of 9,000 euros a month, revenue of 80 euros per order and a variable cost of 20 euros. How many orders a month does it need to break even?
2. A company has a gross margin of 30,000 euros a month and a fixed cost of 24,000 euros. It loses customers, and revenue falls by 15%. What is its profit now, and by what percentage has it fallen?
3. The subscription software company plans to rent a larger office for 5,000 euros more a month. The break-even number of customers (without churn) was 286. What is it now?
4. Someone says: “The full cost of each of our customers is 230 euros and we charge only 100 euros, so the more customers we have, the more we lose.” The variable cost of this company is 30 euros. What is wrong with this statement?
5. Delivery can be outsourced at 6 euros per order, or the company can hire a driver for 3,000 euros a month plus 1 euro of fuel per order. Above how many orders a month should it hire? What else should it consider?
6. A consulting firm spends almost all of its revenue on the wages of its consultants, and the number of consultants rises with the number of projects. How much can it gain from scale?

### Answers

1. 150 orders. The gross margin per order is 60 euros, and 9,000 ÷ 60 = 150.
2. 1,500 euros, down 75%. The gross margin falls to 25,500 euros and the fixed cost stays the same. The degree of leverage gives the same result: 30,000 ÷ 6,000 = 5, and 5 × 15% = 75%.
3. 358. 25,000 ÷ 70 = 357.1, rounded up.
4. Of the 230 euros, 200 euros are fixed cost shared by 100 customers, which does not rise with one more customer. One more customer adds 100 euros of revenue and 30 euros of spending, and the loss falls by 70 euros.
5. Above 600 orders. Each order saves 5 euros, and 3,000 ÷ 5 = 600. Also consider whether the number of orders is steady, and how many orders one driver can deliver at most. While the number is not steady, outsource first.
6. Very little. Its main cost is variable: more customers mean equally more wages. Only fixed spending such as the office, administration and the brand can be shared. With more people, the cost of coordination also rises.
