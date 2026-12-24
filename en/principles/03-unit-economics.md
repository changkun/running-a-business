---
status: done
synopsis: "Does one more customer make the company richer or poorer: the formula that decides it, derived from monthly gross margin per customer, churn and the cost of a new customer, and the conditions under which it holds."
---
# Unit Economics {#sec-unit}

Unit economics answers one question: with one more customer, does the company earn more or lose more. This chapter only derives the formulas and the conditions under which they hold. How to work them out for your own company is in [+@sec-p-unit], and a complete example with numbers is in [+@sec-c-subscription].

## Starting facts

This chapter uses two facts: resources are limited, and the future is uncertain.

Once money has been spent on winning customers it cannot be used for anything else, so it has to come back from the customers it brought. Customers will leave later, and how much comes back is not certain.

## Derivation

### Step 1: look only at what is added

With one more customer, some costs rise and some do not. To judge whether this customer is worth having, count only the part that rises.

- **Variable cost**: rises with the number of customers or with usage, for example the fees for calling a model and payment fees
- **Fixed cost**: does not rise with one more customer, for example the office and the accountant

monthly gross margin per customer = monthly price − monthly variable cost

### Step 2: how long customers stay on average

Assume that every customer is equally likely to leave in each month, with probability c. All customers are there in the first month, 1 − c of them are left in the second, and (1 − c) squared in the third. Adding up the share that is left in each month gives the average number of months a customer stays:

$$
1 + (1-c) + (1-c)^2 + \cdots = \frac{1}{c}
$$

With a monthly churn of 5%, customers stay 1 ÷ 5% = 20 months on average.

### Step 3: how much gross margin one customer brings in all

customer lifetime value = monthly gross margin per customer ÷ monthly churn

### Step 4: compare with the cost of a new customer

One more customer earns the company something only when the lifetime value is higher than the cost of winning a new customer, also called the customer acquisition cost. Putting in the formula of step 3 gives an upper limit for churn:

critical churn = monthly gross margin per customer ÷ cost of a new customer

If actual churn is above this number, the company loses money on every additional customer.

### Step 5: how long until the money is back

The lifetime value only says whether the money comes back in the end. It does not say when. Until then, the company has to advance it.

Without churn, payback time = cost of a new customer ÷ monthly gross margin per customer. With churn, the customers who are left also have to carry the acquisition cost of those who have gone, and the number of months n until payback becomes:

$$
n = \frac{\ln\left(1 - \dfrac{c\,k}{m}\right)}{\ln(1-c)}
$$

Here m is the monthly gross margin per customer, k the cost of a new customer and c the monthly churn. When churn reaches the critical value, c × k ÷ m equals 1 and the payback time becomes infinite. This agrees with the conclusion of step 4.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | Lifetime value | Payback time |
| --- | --- | --- |
| Price | rises | shorter |
| Variable cost | falls | longer |
| Monthly churn | falls | longer |
| Cost of a new customer | unchanged | longer |
| Fixed cost | unchanged | unchanged, but the break-even number of customers rises |

In practice several quantities change together. A higher price may raise churn, and spending more on winning customers may raise the cost of each.

## Where it holds

The formulas rest on five assumptions. When one of them does not hold, use another way of calculating.

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| Monthly churn stays the same | Many new customers leave in the first three months, and then it settles | Group customers by the month they signed up and add up the actual gross margin of each group |
| Revenue per customer stays the same | Customers use more or move to a cheaper plan | Use the actual gross margin of each group of customers in place of a fixed value |
| The time value of money is left out | Customers stay for several years | Convert later gross margin into its value today |
| The way of winning customers can be repeated | Customers come mainly through the founder’s contacts | Record for each customer where they came from, their gross margin and why they left; do not calculate a multiple yet |
| The cost of a new customer does not rise with spending | The customers who are easy to find are used up | Work out the cost of the additional customers; do not use the past average |

## Links to the other principles

- **@sec-fixed**: positive unit economics only means that each customer pays back what it cost to win them. Whether the company as a whole makes a profit also depends on fixed cost
- **@sec-cash**: whether the money lasts until payback is a question of cash
- **@sec-uncertainty**: with very few customers, the estimate of churn is unreliable, and you have to check the worst case

## Check yourself

1. Which kind of cost does the fixed salary of a salesperson belong to?
2. The lifetime value is 4 times the cost of a new customer, and the company can still run out of cash within half a year. Why?
3. Monthly churn falls from 5% to 2.5%, and everything else stays the same. How many times the old lifetime value is the new one?
4. Fixed cost doubles. Does critical churn change?

### Answers

1. The cost of a new customer. The salary is paid in order to win new customers and has to be divided by the number of new paying customers in the same period.
2. The multiple does not contain time. The company has to advance the acquisition cost until payback, and has to pay the fixed cost every month as well.
3. Twice. The lifetime value is inversely proportional to churn.
4. No. Critical churn depends only on the gross margin per customer and the cost of a new customer. What fixed cost affects is the break-even number of customers.
