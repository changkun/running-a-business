---
status: done
synopsis: "List receipts and payments week by week for the next 13 weeks, find the week in which cash is lowest, check it against three bad cases, and then collect overdue money by fixed steps."
---
# Cash Forecast, Receipts and Payments {#sec-p-cash}

At the end of this chapter you will have a cash forecast for the next 13 weeks. You will know in which week there is least money and by which day at the latest you have to decide. You will also have a set of steps for collecting money, so that customers pay on time.

The principle behind it is that whether a company can carry on depends on the cash balance on every day a payment is due, and that even a profit does not guarantee that it can pay, see [+@sec-cash].

## What you need

- Today’s balance of all bank accounts
- Unpaid customer invoices, with amount and due date
- Unpaid supplier bills, with amount and due date
- The payment dates for wages, social security, rent, insurance, software subscriptions and loans
- The taxes to be paid and their dates, from [+@sec-p-tax]
- The bank statements of the last three months, to check whether anything has been left out
- New customers per month, churn and gross margin per customer, from [+@sec-p-unit]

## Steps

1. **Write down the opening balance**. It has to equal today’s balance of the bank accounts, minus money that cannot be used, such as deposits and grants tied to a purpose
2. **Enter receipts by week**. Use the week in which the money arrives, and not the week in which the invoice is sent
3. **Enter payments by week**. Use the week in which you really pay. First enter those whose date and amount are certain, then the estimated ones
4. **Calculate the net amount and the closing balance of each week**. Closing balance = last week’s closing balance + receipts − payments
5. **Find the lowest week**. It decides how much more money the company needs
6. **Set a floor**. Below this amount you must act. A small company can begin with one to two months of fixed cost, and then check whether that is enough if the largest receipt comes a month late
7. **Work out the bad cases**. Change one thing at a time, then put several together
8. **Write down the decision date**. Count back from the week in which cash falls below the floor, by the time it takes to act
9. **Update once a week**. Always on the same day, replace last week’s forecast with the actual numbers, write down the item that was furthest off and why, and add another week at the end

Why 13 weeks: 13 weeks are exactly a quarter and show the next few wage payments, the rent and the taxes due every quarter. This is common practice, and no study has shown that it is better than 8 or 26 weeks. The accounting firm KPMG recommends a rolling forecast of 13 or 17 weeks, which means that a week is added at the end for each week that passes, and checking it against the bank balance ([cash management advice from 2020](https://assets.kpmg.com/content/dam/kpmgsites/uk/pdf/2020/10/managing-cash.pdf)). For the time after that, an estimate by month is enough and does not have to be exact to the week.

### Items that are easily left out

| Item | Why it is easily left out |
| --- | --- |
| Value added tax or sales tax collected from customers | It first comes into the company’s account and has to be passed on to the tax authority later; it is not your own money |
| Loan principal | It is not an expense, so it does not appear in the income statement |
| Buying equipment | The income statement shows only the monthly depreciation |
| Payments once a year | Insurance, annual software fees, the cost of the annual accounts |
| The time payment platforms take to settle | The customer pays by card today, and the money arrives days later |
| Refunds | Customers who paid for a year in advance leave early |

## A worked example

The invented subscription software company now has 130,000 euros in cash and 100 customers, and plans to win 20 new customers a month. Its background and the 12 months worked through are in [+@sec-c-subscription]. Here the first three months are split into 13 weeks.

### Assumptions

- The price is 100 euros a month and monthly churn is 5%. Existing customers are charged automatically in the first week of each month; new customers pay in the week they join
- The variable cost is 30 euros per customer per month and is paid in the last week of each month
- Winning a new customer costs 560 euros, paid in the same week the customer joins
- The fixed cost is 20,000 euros a month: wages of 15,000 euros are paid in the last week, and 5,000 euros for rent, software and the accountant in the first
- Weeks 1 to 4 are month 1, weeks 5 to 8 are month 2, and weeks 9 to 13 are month 3
- The case leaves out tax. A real company has to include it

The number of customers follows the average, so at the end of month 2 it is 129.25 and is not rounded.

First work out the totals by month:

| Item (€) | Month 1 | Month 2 | Month 3 |
| --- | --- | --- | --- |
| Customers at month end | 115 | 129 | 143 |
| Receipts | 11,500 | 12,925 | 14,279 |
| Variable cost | 3,450 | 3,878 | 4,284 |
| Spending on new customers | 11,200 | 11,200 | 11,200 |
| Fixed cost | 20,000 | 20,000 | 20,000 |
| Net amount | −23,150 | −22,153 | −21,205 |

### The table for 13 weeks

Amounts are rounded to the euro, so some rows are off by 1 euro when added up.

| Week | Receipts (€) | Payments (€) | Net amount (€) | Cash at week’s end (€) |
| --- | --- | --- | --- | --- |
| 1 | 10,000 | 7,800 | 2,200 | 132,200 |
| 2 | 500 | 2,800 | −2,300 | 129,900 |
| 3 | 500 | 2,800 | −2,300 | 127,600 |
| 4 | 500 | 21,250 | −20,750 | 106,850 |
| 5 | 11,425 | 7,800 | 3,625 | 110,475 |
| 6 | 500 | 2,800 | −2,300 | 108,175 |
| 7 | 500 | 2,800 | −2,300 | 105,875 |
| 8 | 500 | 21,678 | −21,178 | 84,698 |
| 9 | 12,679 | 7,240 | 5,439 | 90,136 |
| 10 | 400 | 2,240 | −1,840 | 88,296 |
| 11 | 400 | 2,240 | −1,840 | 86,456 |
| 12 | 400 | 2,240 | −1,840 | 84,616 |
| 13 | 400 | 21,524 | −21,124 | 63,493 |

The receipts of week 1 come from the 95 existing customers who stay and 5 new ones, 100 euros each. The payments are 2,800 euros for winning the 5 new customers, plus 5,000 euros for rent and the like. In week 4, the payments also include 15,000 euros in wages and 3,450 euros of variable cost for 115 customers.

At the end of week 1 the balance is higher than at the start. Looking only at this week, you would think that the company is making money. The monthly gap shows only in the week of payday.

### The floor and the decision date

The company sets its floor at 40,000 euros, two months of fixed cost. The lowest point in the 13 weeks is 63,493 euros in week 13, above the floor.

Now look further ahead by month: 43,188 euros at the end of month 4, 23,739 euros at the end of month 5, and nothing left in month 7. So cash falls below the floor in month 5. If raising money or agreeing on a loan takes three months, it has to begin before the end of month 2. Waiting until only 40,000 euros are left in the account is too late.

### Months of cash

months of cash (also called the runway) = cash balance ÷ net cash paid out per month

It is now 130,000 ÷ 23,150 = 5.6 months. Three months later it is 63,493 ÷ 21,205 = 3.0 months. This number can be calculated every week and is a good first line for the regular meeting. It assumes that the money going out each month stays the same. This company is gaining customers and its loss is getting smaller, so in fact the cash lasts until month 7. If large payments are coming, the number is too high, so it cannot replace the table for 13 weeks.

### Different cases

Each case changes only one thing and leaves the others as they are. Amounts are rounded to the nearest hundred euros.

| Case | Cash at the end of week 13 (€) | Difference from the plan (€) |
| --- | --- | --- |
| Plan | 63,500 |  |
| Monthly churn of 11.3%, the upper end of the interval estimated for 5% | 60,800 | −2,700 |
| Spending on new customers as planned, but only half of them come | 59,400 | −4,100 |
| 20% of each week’s receipts come 4 weeks late | 63,200 | −300 |
| All three of the above at once | 56,700 | −6,800 |
| Stop acquiring now | 89,000 | +25,500 |
| 20 customers change in month 1 to paying 1,200 euros for a year in advance | 81,800 | +18,300 |

```{figure}
//| figure: thirteen-weeks
//| label: fig-thirteen-weeks
//| fig-cap: "Cash at the end of each of the next 13 weeks, in thousands of euros. On every payday the balance drops sharply. The bad case starts with the same three settings as in the table above; move the sliders to the situation that worries you. Invented case, with the assumptions given in the text."
```

The table shows:

- **Within 13 weeks, weaker revenue has little effect**. Even with all three setbacks at once, there are only 6,800 euros less. The reason is that receipts are only 38,704 euros and payments 105,211 euros, and most of the payments are fixed in advance
- **What changes this table clearly is spending**. Without winning new customers there are 25,500 euros more. But the months worked through in [+@sec-c-subscription] show that the company then never makes a profit, and the cash lasts only until month 9 instead of month 7. This buys time and does not solve the problem
- **Payment for a year in advance brings cash at once**. The 20 customers pay 22,000 euros more, and in the two months after that about 3,700 euros less come in, which leaves a net 18,300 euros more within the 13 weeks. Less will go on coming in during later months, and the company has to go on providing the service

So what this company has to do in the first 13 weeks is to decide how it will reach a profit, and to begin arranging the money.

## Receipts

The best forecast is of no use if customers do not pay. Collecting money begins when the contract is signed.

In 2026 the debt collection company Intrum surveyed 8,385 businesses in 20 European countries: the payment terms agreed between businesses are 43 days on average, and the money really arrives after 63 days on average ([Intrum’s report](https://www.intrum.com/insights/publications/epr-2026/)). Intrum earns its money by collecting debts and gains when the numbers on late payment are large, so take them only as a guide. You can work out your own number from your last 20 invoices.

### Steps for collecting money

| Time | What to do |
| --- | --- |
| On signing the contract | State the amount, the payment terms, the billing address, the purchase order number and the consequences of late payment. Where payment in advance or an automatic charge is possible, you need no invoice |
| On the day of delivery | Send the invoice. An invoice sent a week late is paid a week late |
| 5 days before the due date | Send a short reminder with the invoice attached, and ask for confirmation that payment has been arranged |
| 1 day after the due date | Write and ask whether there is a problem. If the invoice is wrong or the customer is unhappy with the service, deal with it the same day |
| 7 days after the due date | Call the person who makes the payment, agree on a date, then confirm it in writing |
| 14 days after the due date | Contact the person who made the decision to buy, and explain the consequences set out in the contract |
| 30 days after the due date | Suspend the service as the contract provides, and send a formal written demand |
| 45 to 60 days after the due date | Decide with a lawyer whether to take legal steps, or hand the case to a debt collection company |

You can adjust the number of days to your customers, but write them down and keep to them every time. Most late payments happen because the invoice did not reach the person who pays, because the purchase order number is missing, or because nobody asked.

If the contract does not say that you may suspend the service, do not do so on your own; ask a lawyer first. How to write the terms is in [+@sec-p-contracts].

### Receivables by age

Every week, sort the money still owed to you by how long it is overdue. Here is an example from another invented company, which sends invoices to business customers:

| Status | Amount (€) | Share of all receivables |
| --- | --- | --- |
| Not yet due | 7,200 | 60% |
| 1 to 30 days overdue | 2,400 | 20% |
| 31 to 60 days overdue | 1,200 | 10% |
| More than 60 days overdue | 1,200 | 10% |
| Total | 12,000 | 100% |

share of receivables overdue = overdue receivables ÷ all receivables = 4,800 ÷ 12,000 = 40%. If this number keeps rising, change your payment terms, or stop providing services to customers who are behind. In the cash forecast, treat money that is more than 60 days overdue as money that will not come.

### Legal consequences of late payment

The rules below are as of December 2026. Have a local lawyer confirm them before you take legal steps.

- **European Union**: between businesses, payment is due within 30 days if no period has been agreed; an agreed period is generally no longer than 60 days, unless both sides expressly agree and it is not grossly unfair to the side that is owed the money. The creditor can claim interest and compensation of at least 40 euros ([Directive 2011/7/EU](https://eur-lex.europa.eu/eli/dir/2011/7/oj), Articles 3, 4 and 6)
- **Germany**: where a payment date has been agreed, payment is late once that day has passed, without a reminder ([Section 286 of the German Civil Code (BGB)](https://www.gesetze-im-internet.de/bgb/__286.html)). Between businesses the interest rate for late payment is the base rate plus 9 percentage points, and another 40 euros can be charged ([Section 288](https://www.gesetze-im-internet.de/bgb/__288.html)). Together that is 10.52% in the second half of 2026 and 11.02% in the first half of 2027 ([Deutsche Bundesbank](https://www.bundesbank.de/de/presse/pressemitteilungen/bekanntgabe-des-basiszinssatzes-zum-1-januar-2027-anpassung-auf-2-02--1019710)). For a debt of a fixed amount, you can apply to a court to issue a payment order directly. The other side can object ([Section 688 of the German Code of Civil Procedure (ZPO)](https://www.gesetze-im-internet.de/zpo/__688.html), [Section 694](https://www.gesetze-im-internet.de/zpo/__694.html)). Ordinary claims lose the protection of the courts after three years, counted from the end of the year in which the claim arose and the creditor knew of it ([Section 195 of the Civil Code](https://www.gesetze-im-internet.de/bgb/__195.html), [Section 199](https://www.gesetze-im-internet.de/bgb/__199.html)), so go through old accounts every December

Interest by itself rarely makes a customer hurry. For 10,000 euros paid 45 days late, it is 130 euros at 10.52%, and with the 40 euros of compensation still only 170 euros. Payment in advance, automatic charges and suspending the service have more effect.

## Payments

Payments need an order too. When there is not enough money, do not simply pay whoever presses hardest.

1. **Wages, social security and taxes withheld**. If you pay wages late, you lose employees. If you pay taxes and social security late, managing directors may be personally liable. In Germany, for example, it is a crime to keep back the employees’ share of social security contributions and not pay it over ([Section 266a of the German Criminal Code (StGB)](https://www.gesetze-im-internet.de/stgb/__266a.html))
2. **Suppliers whose failure for one day would affect customers**, see [+@sec-p-suppliers]
3. **Loans with collateral or a guarantee**
4. **Other suppliers**. Get in touch before the due date and propose a new one. It is easier to get agreement by speaking up early than by explaining after a late payment

There are choices when cash is plentiful too. Suppliers often offer “2% off if paid within 10 days, otherwise the full amount within 30 days”. Paying 20 days early for 2% is like an interest rate of about 37% a year (2 ÷ 98 × 365 ÷ 20). If you can borrow for less than that, pay early. The other way round, giving your customers the same discount means borrowing at 37% a year, so compare it first with the rate for a bank overdraft. With an overdraft, the bank agrees that the balance of the account may fall below zero for a time.

### How to close a gap

| Method | How soon it works | Cost and limits |
| --- | --- | --- |
| Stop or put off spending | At once | Winning customers or development slows down |
| Collect overdue money | Days to weeks | The amount is limited |
| Ask customers to pay for a year in advance | Weeks | It takes a discount, and nothing comes in during later months, see [+@sec-p-pricing] |
| Negotiate payment terms with suppliers | Weeks | Has to be done before the due date |
| Sell receivables to a factoring company | Weeks | A fee on each invoice, see the example below |
| Loan or equity | Months | See [+@sec-p-financing] |

Factoring means passing an invoice that is not yet due to another company and receiving most of the money first. Suppose that the invoice is for 100,000 euros, you receive 80% at once, the customer pays after 60 days, the fee is 1.5% of the invoice, and the interest on the money advanced is 6% a year. The cost is 1,500 + 80,000 × 6% × 60 ÷ 360 = 2,300 euros, or 2.3% of the invoice. The rates are assumed in order to show the calculation. For real prices, ask several companies.

## How to judge

| Lowest balance within 13 weeks | What to do first |
| --- | --- |
| Above the floor even in the bad case | Go on as planned, update every week, and also look 12 months ahead by month |
| Above the floor in the plan, below it in the bad case | Write down what will trigger action: at which number you stop which spending |
| Below the floor in the plan | This week, put off all spending that can wait, and begin collecting debts and raising money |
| Below zero in the plan | Contact a lawyer and a tax adviser the same day |

The last row allows no delay. When a company cannot pay what is due, its managing directors may be obliged to file for insolvency within a time limit, and the rules differ from country to country. In Germany the limit is at most three weeks after the company becomes unable to pay; if its assets do not cover its debts and it will probably not be able to carry on through the coming year, it is at most six weeks. These are upper limits, and not waiting periods that may be used in full ([Section 15a of the German Insolvency Code (InsO)](https://www.gesetze-im-internet.de/inso/__15a.html), [Section 19](https://www.gesetze-im-internet.de/inso/__19.html)). Managing directors of German companies also have to keep watching for developments that could threaten the company’s existence ([Section 1 StaRUG, the act on restructuring companies](https://www.gesetze-im-internet.de/starug/__1.html)). A cash forecast updated every week is a suitable tool for this.

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Estimating cash from profit | Payment terms, taxes, principal and equipment are left out | Begin with the bank balance and list items by the date money moves |
| Taking the invoice date as the date of receipt | Every receipt appears weeks too early | Use the number of days customers have really taken in the past |
| Looking only at the balance at month end | You do not see the low point in the week of payday | List by week and find the lowest one |
| Counting contracts that are not signed as receipts | The forecast is always too high | List only signed contracts, and put the rest in an optimistic case |
| Doing it once and never updating it | It is useless after two weeks | Update on the same day every week, and record the item that was furthest off |
| Raising money only once you are short of it | You have to accept very poor terms | Begin early, by the decision date |
| Not asking for payment for fear of offending customers | The longer you wait, the harder it is to collect | Follow fixed steps, the same for every customer |

## Decision exercises

1. **Find the lowest point**: a company starts with 40,000 euros in cash and has a floor of 10,000 euros. In the next four weeks its receipts are 9,000, 8,000, 12,000 and 9,000 euros, and its payments 6,000, 26,000, 7,000 and 24,000 euros. In which week is the lowest point, and how much is it? What happens if the 8,000 euros of week 2 come three weeks late? What should be done now?
2. **Pay early or not**: a supplier’s bill is 20,000 euros, with 2% off if paid within 10 days, otherwise the full amount within 30 days. The company can use an overdraft at 10% a year. Should it pay early?
3. **A long-standing customer is behind**: a long-standing customer owes 3,000 euros, already 40 days overdue. The customer says that it will all be paid together next month, and asks for another 2,000 euros of services. How do you respond?

### Answers

1. **Week 4, 15,000 euros**. The balances at the end of the four weeks are 43,000, 25,000, 30,000 and 15,000 euros. If the 8,000 euros are three weeks late, they come only in week 5, and at the end of week 4 only 7,000 euros are left, below the floor. Contact this customer now to confirm the payment date, and at the same time find a payment that can be put off until week 5.
2. **Yes, as long as there is enough at the lowest point**. Paying early saves 400 euros. The interest on an overdraft of 19,600 euros for 20 days is about 107 euros. First move this payment forward in the table for 13 weeks and make sure that the lowest week is still above the floor.
3. **Collect the old debt first, then provide new services**. You can agree to have the 3,000 euros paid in two parts, with dates in writing, and ask for payment in advance for the new services. If you go on giving credit, the debt grows from 3,000 to 5,000 euros. Also find out the reason for the delay: unhappiness with the service and a shortage of cash call for different answers.

## Your own numbers

First fill in today’s situation:

| Number | My result | Date |
| --- | --- | --- |
| Opening cash, equal to the bank balance |  |  |
| Floor |  |  |
| Net cash paid out per month |  |  |
| Months of cash |  |  |
| Share of receivables overdue |  |  |

Then fill in the 13 weeks row by row:

| Week | Receipts | Payments | Net amount | Cash at week’s end |
| --- | --- | --- | --- | --- |
| 1 |  |  |  |  |
| 2 |  |  |  |  |
| … |  |  |  |  |
| 13 |  |  |  |  |

**Done when**: you have a cash forecast for the next 13 weeks whose opening balance equals the bank balance. You can name the lowest week, the lowest balance in the bad case and the latest decision date, and you have settled the day of the weekly update and who is responsible for it.
