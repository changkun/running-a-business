---
status: done
synopsis: "Why customers pay: the ceiling and the floor of a price, derived from voluntary exchange, and how alternatives and switching costs move them. You will be able to work out a range of prices that is possible."
---
# Value and Exchange {#sec-value}

This chapter answers one question: why customers pay. The answer is that they think buying is better than carrying on as they are. From this follows the most that a customer is willing to pay and the least that the company has to charge. How to find these numbers in interviews is in [+@sec-p-positioning], and how to set a price is in [+@sec-p-pricing].

## Starting facts

This chapter uses one fact: exchange is voluntary.

A customer can buy from you, buy from someone else, or do nothing at all. The company can also turn down a deal that would lose money. So for a deal to happen, both sides must think it better than no deal.

## Derivation

### Step 1: customers always compare you with another way of doing things

Before customers meet you, they already have some way of dealing with their problem. It may be manual work, a spreadsheet, another company’s product, or simply putting up with it. What a customer would do without you is called the alternative. Doing nothing is an alternative too.

Customers do not judge on its own whether your product is good. They judge whether they are better off after changing to you. The same product can be worth a lot to a customer who does the work by hand, and nothing to one who already has a good set of tools. The product is the same; the alternative is different.

### Step 2: write down the customer’s comparison

Express both choices as amounts per month.

- **Value of the product**: the benefit per month once the product is in use, minus what customers still have to spend themselves, written V. The price paid to you is not included
- **Net value of the alternative**: the benefit per month of carrying on as before, minus what it costs, written A
- **Cost of changing over**: what it takes to move from the present way of working to the new product, such as importing data, training staff and getting used to a new process. It is also called the switching cost. It usually occurs only once and has to be divided by the number of months the product is expected to be used. The amount per month is written S
- **Price**: the money paid to the company each month, written P

After buying, the customer has V − P − S each month. Without buying, the customer has A. Only if the first is larger will the customer buy:

$$
V - P - S > A
$$

### Step 3: the ceiling of the price

Rearranging this gives the ceiling of the price:

$$
P < V - A - S
$$

ceiling = value of the product − net value of the alternative − monthly share of the cost of changing over

Above this number, the customer would lose by buying. The ceiling is also called the customer’s willingness to pay. It is set by the customer’s situation, and the company’s costs do not appear in the formula. What it cost to develop a product has nothing to do with what customers are willing to pay.

Many products do something the customer could already do, only at a higher cost. The two ways then give the same result, the difference between V and A is simply the spending saved each month, and the formula becomes shorter:

ceiling = spending saved per month − monthly share of the cost of changing over

An example: a certain job now costs 400 euros a month. With the product, the manual work that remains costs 150 euros a month. Changing over costs 600 euros once, and the product is expected to be used for 12 months.

| Item | Calculation | Per month (€) |
| --- | --- | --- |
| Spending saved | 400 − 150 | 250 |
| Share of the cost of changing over | 600 ÷ 12 | 50 |
| Ceiling | 250 − 50 | 200 |

If the customer plans to use the product for only 6 months, the monthly share of the cost of changing over is 100 euros and the ceiling falls to 150 euros. The shorter the expected use, the less willing customers are to change.

### Step 4: a customer’s doubts lower the ceiling

The last step assumed that the customer is sure the product works. Before buying, that is not so. The product may be less good than described, and the staff may not want to use it.

In the simplest form: the customer thinks the product works with probability q, and if it does not work it brings no benefit at all. The price and the cost of changing over are paid whether it works or not. The ceiling the customer sees is then:

ceiling = q × spending saved per month − monthly share of the cost of changing over

With the numbers from above:

| Customer’s confidence | Calculation | Ceiling (€) |
| --- | --- | --- |
| 100% | 250 − 50 | 200 |
| 90% | 225 − 50 | 175 |
| 70% | 175 − 50 | 125 |
| 50% | 125 − 50 | 75 |

The product has not changed at all, but when confidence falls from 90% to 50%, more than half of the ceiling is gone. So whatever helps customers believe in the result has a value of its own: data from other customers, a short trial, an agreement to refund the money if the result is not reached.

Real customers are often more cautious than this formula. In a series of decision experiments, the economists Samuelson and Zeckhauser found that people choose to keep things as they are too often. They saw the same tendency in the real choices of health plans and retirement programs by university faculty ([abstract of the 1988 paper](https://econpapers.repec.org/RePEc:kap:jrisku:v:1:y:1988:i:1:p:7-59)). So a price only a little below the ceiling is usually not enough to make people change.

### Step 5: the floor of the price

The company compares too: is it better off with this customer than without?

- **In the short run, the floor is the variable cost**. Variable cost is spending that occurs only because one more customer is served, such as usage fees and payment fees. Below it, every additional customer adds to the loss. Rent and the wages of developers do not fall in the short run because there is one customer fewer, so they do not affect this one decision
- **In the long run, the other costs have to be added**. Rent, wages and the money spent on winning customers must in the end be covered by what customers pay. If every customer were charged only the variable cost, nothing would pay for these, and the company would close in the end

To go on with the example, suppose the variable cost is 60 euros a month and each customer also has to carry 50 euros of other costs. The floor is 60 euros in the short run and 110 euros in the long run. How the other costs are shared depends on how many customers there are, see [+@sec-fixed].

### Step 6: the range of prices and what each side gains

The prices between floor and ceiling are possible. Within this range, both sides are better off than without a deal.

```{figure}
//| figure: price-window
//| label: fig-price-window
//| fig-cap: "The range of possible prices, amounts per month in euros. When the price lies between the variable cost and the customer’s ceiling, both sides gain. The starting numbers are those of the example in the text: 250 euros saved per month, 600 euros to change over once, a variable cost of 60 euros, and 50 euros of other costs to carry. The sliders change the spending saved, the customer’s confidence, the months of use, the variable cost and the price."
```

The company’s part is the price minus the variable cost, called the gross margin. With a ceiling of 200 euros and a variable cost of 60 euros, the deal produces 140 euros of benefit a month in all. The price decides how it is divided:

| Price (€) | Customer’s net gain per month | Company’s gross margin per month |
| --- | --- | --- |
| 80 | 120 | 20 |
| 150 | 50 | 90 |
| 190 | 10 | 130 |

Two things follow:

- **The price only divides the benefit; it does not create any**. To make the total larger, the only ways are to raise the value of the product, lower the cost of changing over, or lower the variable cost
- **When the ceiling is below the floor, no price is possible**. Changing the price does not help then. You need other customers or another product

### Step 7: different customers have different ceilings

Alternatives, frequency of use and the cost of changing over differ from customer to customer, so each has a different ceiling. Suppose there are five customers with ceilings of 80, 120, 200, 250 and 400 euros, the variable cost is 40 euros for each, and the company can set only one price. Assume that a customer also buys when the price equals the ceiling:

| Price (€) | Customers who buy | Monthly revenue (€) | Monthly gross margin (€) |
| --- | --- | --- | --- |
| 80 | 5 | 400 | 200 |
| 120 | 4 | 480 | 320 |
| 200 | 3 | 600 | 480 |
| 250 | 2 | 500 | 420 |
| 400 | 1 | 400 | 360 |

The price with the highest gross margin is 200 euros, and it gives up two customers. The price with the most customers has the lowest gross margin.

This also shows why it matters which customers you choose. If the company looks only for customers whose ceiling is above 200 euros, the same product has a wider range of prices. Choosing one kind of customer first, and then telling them in what way the product is better than what they do now, is called positioning.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | Ceiling | Floor | Possible range |
| --- | --- | --- | --- |
| Value of the product | rises | unchanged | wider |
| Net value of the alternative | falls | unchanged | narrower |
| Cost of changing over | falls | unchanged | narrower |
| Expected months of use | rises | unchanged | wider |
| Customer’s confidence in the result | rises | unchanged | wider |
| Variable cost | unchanged | rises | narrower |

The alternative can change by itself. When another company brings out a better product, or customers learn a new way of doing the job, your ceiling falls although you have done nothing wrong.

The cost of changing over works in two directions. It makes it hard for new customers to come to you, and hard for existing ones to leave. How it affects profit is in [+@sec-competition].

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| The person who pays is the person who uses it | Employees use it, the head of department decides, finance pays | Work out the value for each person; each must be better off |
| Customers can work out the value | The benefit is less risk, less mental effort, or comes only much later | First help the customer estimate the size of the loss and how likely it is, then talk about the price |
| Time saved is money saved | The time saved is not used for other work and does not reduce overtime | Count only spending that really falls or extra work that really gets done |
| Customers choose freely | The law or the parent company requires a certain kind of product | The requirement itself is the reason to buy; compare the total cost of the options that meet it |
| The alternative stays the same | A competitor enters, or technology changes fast | Estimate the ceiling again at regular intervals; do not rely on one calculation for long |

The first row is the most common. Users care about convenience, those who decide care about risk and results, and those who pay care about the budget. In a small company one person often fills all three roles; in a large one they are usually different people. If users like the product a lot and the person who pays sees no benefit, there is still no deal.

## Links to the other principles

- **@sec-competition**: when other companies enter, the customer’s alternative gets better and the ceiling falls with it
- **@sec-unit**: the price minus the variable cost is the gross margin per customer, and it decides whether the money spent on winning the customer comes back
- **@sec-fixed**: how many customers share fixed costs such as rent and wages decides the floor in the long run
- **@sec-uncertainty**: a customer’s ceiling can only be estimated from evidence, and saying that one would pay and actually paying are evidence of different strength

## Check yourself

1. It cost 100,000 euros to develop a product. Does this number tell you what customers are willing to pay?
2. A customer spends 300 euros a month on a certain job. With the product this spending disappears. Changing over costs 240 euros once, and the product is expected to be used for 12 months. What is the ceiling?
3. The product in the last question costs 250 euros, and the customer still does not buy. Give two possible reasons.
4. A possible customer now handles the problem with a free spreadsheet and spends one extra hour a month on it. Your product saves this hour. Why is it hard to sell to this customer?
5. Someone suggests attracting customers with a price below the variable cost and “making it up on volume later”. What is wrong with this?
6. The employees like a tool a lot, and their manager does not approve the purchase. Explain this with the method of this chapter.

### Answers

1. No. The ceiling is set by the value to the customer, the alternative and the cost of changing over. The development cost has already been spent and does not appear in the formula.
2. 280 euros. The customer saves 300 euros a month, and the monthly share of the cost of changing over is 240 ÷ 12 = 20 euros.
3. The price is only 30 euros below the ceiling. If the customer’s confidence in the result is below about 90%, the ceiling falls below 250 euros (0.9 × 300 − 20 = 250). The customer may also have misjudged the cost of changing over, or may be used to keeping things as they are. And the person who pays may not be the person who uses it.
4. The ceiling is at most the value of one hour, and the cost of changing over still has to be taken off. The difference is so small that the range of possible prices is very narrow or does not exist. Look for customers who lose more each month.
5. When the price is below the variable cost, every additional customer adds to the loss, and the more there are, the larger the loss. This can only work if the price can be raised later or the variable cost can fall below it, and the company needs the cash to last until then.
6. The manager is the one who pays. The convenience for the employees has not turned into a benefit that the manager can see, such as less overtime, fewer errors or less spending. Work out the value for the manager separately.
