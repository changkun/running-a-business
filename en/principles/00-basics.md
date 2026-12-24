---
status: done
synopsis: "The roles in a company, what twelve basic terms mean, how one equation records every transaction, why revenue, money received and profit differ, and a few common calculations."
---
# Basic Knowledge {#sec-basics}

This chapter gives the terms, one equation and a few calculations that all later chapters use. After reading it, you can say how much of a piece of business is revenue, how much is money received and how much is profit, and you can see what is missing from a number that someone gives you. If you can already answer the questions at the end, go straight to @sec-value.

## The company, its shareholders and its managers

A company is a legal person of its own, with its own money, contracts and debts. The money in the company’s account is not the owner’s personal money. The owner is the person who owns the company and runs it.

| Role | What they do | What they get from the company |
| --- | --- | --- |
| Shareholder | Owns the company, decides major matters, chooses the managers | Dividends, proceeds from selling shares |
| Manager | Runs the company from day to day, carries legal duties | Salary |
| Employee | Does the work of the job | Salary |
| Creditor | Lends money to the company, or is waiting for the company to pay | Principal and interest, paid before shareholders |

- **One person, several roles**: the owner of a small company is often shareholder and manager at once. Salary and dividends come from different roles and are taxed differently.
- **Limited liability**: in a limited liability company, shareholders usually lose only the money they put in. An owner who has signed a personal guarantee, or who breaks a legal duty as a manager, may still be personally liable.
- **No company founded**: for someone who does business in their own name, the person and the business are the same in law, and debts have to be paid from personal property as well.

How to choose a legal form is in [+@sec-p-form]. How to divide the shares when several people work together is in [+@sec-p-partners].

### Who is paid first when a company closes {#sec-basics-order}

When a company does not have enough money for all its debts, the money is shared out in an order. Roughly, the order is:

1. **Creditors with security**, who are paid out of the particular thing that was given as security. If it does not bring in enough, the rest counts as an ordinary claim
2. **The costs of liquidation**, meaning the costs of selling what the company owns and settling its debts, and claims that the law puts first. Many countries place part of the employees’ wages here, and the rules differ from country to country
3. **Ordinary creditors**, such as suppliers, the landlord and lenders without security, in proportion to their claims
4. **Shareholders**, who share what is left

For example, a company closes and everything it owns is sold for 80,000 euros. It owes the bank 50,000 euros, secured on its equipment, and the equipment brought exactly 50,000 euros. It also owes 60,000 euros to suppliers and others. Assume that the costs of liquidation and the wages have already been paid and do not come out of the 80,000 euros. The ordinary creditors share the remaining 30,000 euros and get back 0.5 euros for each euro owed. The shareholders get nothing.

This order explains many habits: why lenders want security, why suppliers do not like to let a new company receive goods first and pay later, and why shareholders ask for a higher return than interest.

## Twelve basic terms

The examples come from the case that runs through the whole book: an invented subscription software company with 100 customers.

| Term | Meaning | Example |
| --- | --- | --- |
| Revenue | Amount earned by providing services or delivering goods | 10,000 euros this month |
| Cost of sales | Spending that goes directly into providing the product | 3,000 euros for servers and payment fees |
| Expenses | Spending to keep the company going and develop it | 25,600 euros for research and development, sales and administration |
| Profit | Revenue minus costs and expenses | An operating loss of 18,600 euros this month |
| Cash | Money that can be used at once | A bank balance of 130,000 euros |
| Assets | Things the company owns that can bring in a return | Cash, equipment, receivables |
| Liabilities | Money or services the company owes to others | Loans, payables, deferred revenue |
| Equity | What belongs to the shareholders after liabilities are taken from assets | Money put in by shareholders plus accumulated profit, minus dividends |
| Receivables | The service has been provided, the customer has not yet paid | Invoices sent and not yet paid |
| Payables | The company has received the service and has not yet paid | This month’s unpaid cloud bill |
| Deferred revenue (payments received in advance) | The customer has paid, the service has not yet been provided | The remaining 11 months of a prepaid annual fee |
| Capital spending | Buying assets that will be used for a long time | Two computers, 3,600 euros in total |

## One equation

**Assets = liabilities + equity**. Every transaction of the company keeps this equation true.

The table below shows the first six transactions of another, new company. Each row gives the balances after the transaction, in euros:

| Transaction | Cash | Equipment | Total assets | Liabilities | Equity |
| --- | --- | --- | --- | --- | --- |
| 1. Shareholders put in 50,000 | 50,000 | 0 | 50,000 | 0 | 50,000 |
| 2. Borrows 20,000 | 70,000 | 0 | 70,000 | 20,000 | 50,000 |
| 3. Buys equipment for 6,000 | 64,000 | 6,000 | 70,000 | 20,000 | 50,000 |
| 4. A customer prepays an annual fee of 1,200 | 65,200 | 6,000 | 71,200 | 21,200 | 50,000 |
| 5. Pays wages of 4,000 | 61,200 | 6,000 | 67,200 | 21,200 | 46,000 |
| 6. Provides one month of service | 61,200 | 6,000 | 67,200 | 21,100 | 46,100 |

```{figure}
//| figure: balance-steps
//| label: fig-balance-steps
//| fig-cap: "What the company owns after each of the six transactions, and whom that money belongs to, in euros. The two bars always have the same length. Move the slider to go through the transactions one by one."
```

The table shows that:

- **Borrowed money is not revenue**. Cash goes up, equity stays the same.
- **Buying equipment does not reduce profit at once**. Cash turns into equipment. The price of the equipment is then spread over the years it is used and recorded as an expense month by month, which is called depreciation.
- **A prepaid annual fee is a liability first**. The company still owes the customer the service.
- **Only when the service is provided does the liability become revenue**. Transaction 6 recognizes 100 euros of revenue, and cash does not change in that month.

After the six transactions, equity is 3,900 euros less than the 50,000 euros that the shareholders put in. This is the company’s loss so far: 100 euros of revenue minus 4,000 euros of wages. Yet there is 11,200 euros more cash than was put in. Someone who looks only at the bank balance would think that the company is making money.

## Revenue, money received and profit {#sec-basics-three}

In one and the same month, one piece of business can have three different numbers. Suppose a company provides one month of service to each of three customers in March, at 100 euros each. The servers cost 30 euros per customer, and that bill only arrives in April:

| Customer | How they pay | Revenue in March (€) | Money received in March (€) | The difference is recorded as |
| --- | --- | --- | --- | --- |
| A | Pays for March in March | 100 | 100 | No difference |
| B | Prepays a year on March 1 | 100 | 1,200 | Payment received in advance, 1,100 |
| C | Receives an invoice, pays in April | 100 | 0 | Receivable, 100 |
| Total |  | 300 | 1,300 |  |

- **Revenue of 300 euros**: three services were provided in March
- **Profit of 210 euros**: revenue minus 90 euros for servers. The bill has not been paid yet, but it belongs to March and is recorded as a payable
- **1,300 euros more cash**: the money that really came in during March

Check it with the equation. Assets rise by 1,300 of cash and 100 of receivables, 1,400 euros in all. Liabilities rise by 1,100 of payments received in advance and 90 of payables, 1,190 euros in all. Equity rises by 210 euros, exactly the profit.

The three numbers answer three questions. Revenue says how much business was done this month, profit says whether it was worth doing, and cash says whether the bills can be paid. The later chapters deal with them one by one, and none can stand in for another.

### Tax collected for the state is not revenue

Many countries charge value added tax on sales. The company collects it and passes it on to the tax office. Suppose the rate is 20%: the company sells a service for 100 euros, and the customer pays 120 euros.

- Revenue is 100 euros, and the other 20 euros are owed to the tax office
- The company also pays value added tax on what it buys and can usually deduct it. If it bought services for 30 euros this month and paid 6 euros of value added tax on them, it only has to pass on 14 euros

This money stays in the account for a few weeks or months and looks like the company’s own. Finding out on the day the tax is due that it has already been spent is a common cash problem. The rates, the sales level above which a company has to register and the filing dates differ from country to country, see [+@sec-p-tax].

## Common calculations

Three terms in the table first. Gross margin is revenue minus the cost of sales; for a single product, it is the price minus its direct cost. Markup is the gross margin divided by the cost. Churn is the customers who leave in a period as a share of those there at its start.

| Calculation | Example | Easy mistake |
| --- | --- | --- |
| Gross margin rate and markup | Cost 30 euros, price 100 euros. The gross margin rate is 70% (70 ÷ 100), the markup is 233% (70 ÷ 30) | Mistaking the markup for the gross margin rate |
| Percentage points and percent | Churn falls from 5% to 4%. That is 1 percentage point, or 20% | Saying that it “fell by 1%” |
| Per month and per year | With a churn of 5% a month, 95% to the power of 12, or 54%, are left after a year. The churn over a year is 46% | Multiplying by 12 and getting 60% |
| Weighted average | 80 customers pay 100 euros a month and 20 pay 40 euros. The average is (80 × 100 + 20 × 40) ÷ 100 = 88 euros | Adding 100 and 40, dividing by 2 and getting 70 euros |
| Year over year and period over period | Year over year compares with the same period last year, period over period with the period just before | Judging a seasonal business period over period |
| Compound growth | Growth of 5% a month is about 80% in a year | Multiplying by 12 and getting 60% |
| Mean and median | Five customers pay 1,000, 1,000, 1,000, 1,000 and 21,000 euros a year. The mean is 5,000 euros, the median 1,000 euros | Looking only at the mean and missing the effect of one large customer |
| Discount | With 20% off a price of 100 euros, the gross margin falls from 70 to 50 euros, and you have to sell 40% more to keep the same total gross margin | Thinking that selling 20% more is enough |

## What to ask before you use a number {#sec-basics-read}

Numbers in reports, in the news and in sales material often come without an explanation. Ask four questions before you use one:

| Question | Without an explanation | Once it is clear |
| --- | --- | --- |
| What is being counted? | We have 5,000 users | 5,000 people have signed up, 320 of them pay |
| Over which period? | Revenue of 500,000 euros | The revenue of the whole of 2026, or last month’s revenue times 12 |
| Compared with what? | Growth of 50% | From 2 to 3 customers a month |
| Where does it come from? | A market of 1 billion euros | An estimate by a company that sells reports, which has not published its method |

When you write down numbers yourself, make these four things clear as well. Three months later, even you will not remember what was being counted.

## Documents, accounts and professionals

One sale produces the following records, in this order:

1. **Quote**: scope, price, how long it is valid
2. **Contract**: the rights and duties of both sides
3. **Invoice**: amount due, tax and due date
4. **Receipt of payment**: the bank statement
5. **Bookkeeping**: the documents above are recorded by category; these categories are called accounts
6. **Tax returns and annual accounts**: prepared from the books

If a document is missing at any of the earlier steps, the numbers after it cannot be relied on.

| Professional | Responsible for | When to go to them |
| --- | --- | --- |
| Tax adviser | Bookkeeping, tax returns, annual accounts | From the day the company is founded |
| Lawyer | Contract templates, employment, disputes | Before signing an important contract, hiring or dismissing someone |
| Auditor | Independent check of the accounts | When the company reaches the size set by law, or when investors ask for it |

Professionals give advice. The decision and the responsibility stay with the managers.

## Check yourself

1. A customer prepays an annual fee of 1,200 euros today. How much revenue does the company have today?
2. The company borrows 20,000 euros. By how much does profit rise?
3. Cost 60 euros, price 100 euros. What are the gross margin rate and the markup?
4. Churn falls from 10% to 8%. By how much has it fallen?
5. The company has assets of 80,000 euros and liabilities of 30,000 euros. How much is its equity?
6. Can the owner pay the rent for their own home from the company’s account?
7. On March 31 the company sends a customer an invoice for 600 euros. The service was completed in March, and the customer pays in May. How much are revenue and money received in March?
8. A company closes and what it owns is sold for 20,000 euros. The costs of liquidation and the wages have been paid, and nothing was given as security. It owes suppliers 40,000 euros, and the shareholders once put in 50,000 euros. How much do the suppliers and the shareholders get?
9. A friend says that their company “grows by 20% a month”. What do you ask first?

### Answers

1. Almost none on that day. The service is recognized over time, 100 euros a month, and the rest is a payment received in advance.
2. Zero. Cash and liabilities both rise by 20,000 euros.
3. The gross margin rate is 40%, the markup about 67%.
4. By 2 percentage points, which is 20%.
5. 50,000 euros.
6. Not directly. The company and the person are separate in law, and the owner has to take money out as salary, as dividends or by claiming expenses according to the rules.
7. Revenue is 600 euros, money received is 0. The difference is recorded as a receivable of 600 euros. Value added tax is left out here.
8. The suppliers get 20,000 euros, half of what they are owed. The shareholders get 0.
9. What is growing, from how much to how much, for how many months, and where the number comes from. If 20% a month really went on for a year, the result would be 8.9 times the starting number.
