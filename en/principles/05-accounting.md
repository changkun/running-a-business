---
status: done
synopsis: "How to record the running of a company in numbers: the three statements, derived from one equation, and the month to which revenue belongs. You will be able to explain why profit and cash differ."
---
# Accounting and the Three Statements {#sec-accounting}

This chapter answers one question: how can the running of a company be recorded in numbers so that people outside it can understand it too? The answer is three statements. One says what the company has and what it owes, one says how much it earned over a period, and one says where cash came from and where it went. All three record the same set of transactions. If you look at only one of them, you miss the time that lies between delivery and payment.

How to draw up your own three statements each month is in [+@sec-p-books]. How to read those of others is in [+@sec-p-reports].

## Starting facts

This chapter uses two facts: people differ in what they know and what they want, and payments take cash.

Shareholders, lenders and the tax office cannot see inside the company. Its managers can, but they may want the numbers to look good. So people outside need one common set of rules for the records, and the company cannot be left to decide by itself how to write them. These rules are called accounting standards.

Payments take cash, and delivery and payment often do not fall on the same day. So a record of bank movements alone does not say whether the company made money, and a record of what it earned does not say whether it still has the money to pay wages. The two have to be recorded separately.

## Derivation

### Step 1: every asset has a source

Everything a company owns was bought with money that came from somewhere. There are only two sources. What others have given and must get back later is called liabilities. What belongs to the shareholders is called equity, and it includes the money they put in and the profit the company has accumulated. So:

$$
\text{assets} = \text{liabilities} + \text{equity}
$$

A list of the assets, liabilities and equity on one particular day is the **balance sheet**. It is like a photograph and describes only that day. After each of the six transactions in [+@sec-basics], the equation holds.

This gives a way to check: if the two sides are not equal, some transaction is missing or wrongly recorded. But equal sides do not guarantee that there is no mistake. If a whole transaction was never recorded, the equation still holds.

### Step 2: to see whether money was made, look at why equity changed

Between two photographs, equity rises or falls for two kinds of reasons:

- **Dealings between the company and its shareholders**: shareholders put money in, or the company pays a dividend
- **The result of the business**: providing services or selling goods raises equity, which is called revenue; what is used up in doing so lowers equity, which is called costs and expenses

The total of the second kind is the profit. Listed item by item, it is the **income statement**. It describes a period, for example a month or a year. Borrowing raises cash and also raises liabilities, and equity does not change, so borrowed money does not appear in the income statement.

### Step 3: revenue is recorded on delivery, not on payment

The income statement uses accrual accounting: revenue is recognized when the service is provided or the goods are delivered, whenever the money arrives.

The equation shows why. When a customer prepays for a year, the company has more cash and also one more duty, to provide the service over the next 12 months. Cash and liabilities rise together, equity does not change, and so there is no revenue on that day. With each month of service provided, the duty shrinks by one portion, and only then does equity rise by one portion.

A customer signs a one-year contract on January 1 for a total of 1,200 euros, is invoiced in January and pays in February. At the end of January the five numbers are:

| Amount | Meaning | End of January (€) |
| --- | --- | --- |
| Contract value | Total price of the contract | 1,200 |
| Amount invoiced | Invoices already sent | 1,200 |
| Cash received | Cash that has already arrived | 0 |
| Revenue | Service already provided | 100 |
| Annualized revenue | This month’s recurring revenue × 12 | 1,200 |

All five are called “revenue” by some people. Only the 100 euros are revenue in the income statement.

### Step 4: revenue is recognized once for each promise in a contract

The international standard IFRS 15 determines revenue in five steps ([full text of the standards as published by the EU](https://eur-lex.europa.eu/eli/reg/2023/1803/oj)):

1. Identify the contract with the customer
2. Find the separate promises in the contract
3. Determine the transaction price
4. Divide the price among the promises according to what each would cost if sold separately
5. Recognize revenue as each promise is fulfilled

Services are usually recognized bit by bit over time, goods usually all at once on delivery.

An example: a customer pays 1,440 euros for a year of service together with one training session at the start. Sold separately, the two would cost 1,200 euros and 400 euros, 1,600 euros in all, so the contract price is 90% of the separate prices.

| Promise | Separate price (€) | Share of the contract price (€) | When recognized |
| --- | --- | --- | --- |
| One year of service | 1,200 | 1,080 | 90 euros a month |
| Training at the start | 400 | 360 | When the training is completed |

If the training is completed in the first month, revenue in that month is 450 euros, not 1,440 euros.

When you sell through someone else’s platform, you also have to decide how much to record. If you control the goods or service before they pass to the customer, you are the principal. You record the whole amount the customer pays as revenue and the platform’s share as an expense. This is called recording gross. If you only arrange the deal for someone else, you are an agent and record only the part you keep as revenue. This is called recording net. Profit is the same either way; revenue and profit margin differ. A real example is in [+@sec-c-anthropic].

### Step 5: expenses belong to the period that gets the benefit

To work out how much was earned in a period, expenses have to be matched to that period too. If a machine that is used for three years were charged in full to the month it was bought, that month would seem to lose a lot, and the 35 months after it would seem to earn a lot. So expenses and payments often fall in different months:

| Item | In the income statement | When cash goes out |
| --- | --- | --- |
| Depreciation | The cost of equipment is spread over the years of use | When the equipment is bought |
| Capitalized expenses | Development spending is recorded as an asset first and then amortized, that is, spread over the months as an expense | When the wages are paid |
| Share-based pay | The value of the equity given to employees is spread over the years they have to stay | Usually no cash goes out; the price is a smaller share for the existing shareholders |
| Accrued expenses | An expense that has occurred but is not yet paid is recorded first | Later, when it is paid |

### Step 6: divide profit into four levels

Only when revenue and expenses are arranged in levels by their nature can you see which part makes money and which part loses it.

| Level | Calculation | What it says |
| --- | --- | --- |
| Revenue | Services provided or goods delivered in this period | How much customers want the product |
| Gross margin | Revenue − cost of sales | Whether the product itself makes money |
| Operating profit | Gross margin − research − sales and marketing − administration | Whether the main business makes money |
| Net profit | Operating profit ± interest, gains and losses on investments and change in fair value − tax | What the shareholders end up with |

Change in fair value is the amount by which investments the company holds, or debts it owes, go up or down when they are valued again at market prices. Often no cash comes in or goes out with it.

Here is the calculation for an invented subscription software company. Its background is in [+@sec-c-subscription]: it has 100 customers who pay by the month, each paying 100 euros, and each costs 30 euros a month in servers and payment fees. The fixed cost of 20,000 euros a month is split into 12,000 euros of research and 8,000 euros of administration. For the cost of winning new customers, the monthly average of the last quarter is used: 16,800 ÷ 3 = 5,600 euros. Interest income is assumed to be 200 euros, and tax is left out.

| Item | Calculation | This month (€) |
| --- | --- | --- |
| Revenue | 100 × 100 | 10,000 |
| Cost of sales | 100 × 30 | −3,000 |
| **Gross margin** |  | **7,000** |
| Research |  | −12,000 |
| Sales and marketing | 16,800 ÷ 3 | −5,600 |
| Administration |  | −8,000 |
| **Operating loss** |  | **−18,600** |
| Interest income |  | 200 |
| **Net loss** |  | **−18,400** |

```{figure}
//| figure: income-waterfall
//| label: fig-income-waterfall
//| fig-cap: "One month’s income statement of the invented subscription software company, in euros. Starting from revenue, each row takes off one cost or expense; the four rows in a darker color are revenue and the levels of profit. Move the sliders to see how many customers it takes to make a profit."
```

The gross margin covers only 27% of the spending on research, sales and administration (7,000 ÷ 25,600). The product itself makes money. The loss comes from not yet having enough customers to share the other expenses, see [+@sec-fixed].

### Step 7: cash gets a statement of its own

The income statement deliberately ignores the days on which money is received and paid. So a third statement is needed that records only cash, called the **cash flow statement**. It divides changes in cash into three kinds:

| Section | What it includes | Question it answers |
| --- | --- | --- |
| Operating | Money received from customers; payments of wages, suppliers and tax | Can the daily business support itself |
| Investing | Buying equipment, software developed in-house and recorded as an asset, buying and selling investments | How much was spent on the future |
| Financing | Money from shareholders, borrowing, repaying principal, dividends | How much was taken from outside, and how much was given back |

If everything were received and paid in the same month and no equipment were bought, this company’s cash would fall by 18,400 euros, the same as the net loss. It would have 148,400 euros at the start of the month and 130,000 euros at the end. In that case the third statement adds no information.

### Step 8: how the three statements are connected

Suppose four more things happen in the same month:

| Event | Profit this month (€) | Cash this month (€) | Later effect |
| --- | --- | --- | --- |
| 20 customers change to paying for a year in advance, 1,200 euros each | 0 | +22,000 | Revenue but no payments in the 11 months that follow |
| Buys equipment for 36,000 euros, to be used for 3 years | −1,000 | −36,000 | Depreciation of 1,000 euros a month, for 36 months in all |
| Capitalizes 6,000 euros of research wages, amortized over 3 years | +6,000 | 0 | Amortization of about 167 euros a month from next month |
| Grants employees equity worth 48,000 euros, for which they have to stay 4 years | −1,000 | 0 | An expense of 1,000 euros a month, for 48 months in all |
| **Total** | **+4,000** | **−14,000** |  |

The 22,000 euros in the first row are 20 × 1,200 minus the 2,000 euros that these customers would have paid anyway.

- **The net loss** shrinks from 18,400 euros to 14,400 euros, which looks like an improvement
- **The cash going out** rises from 18,400 euros to 32,400 euros; in reality money is tighter
- **Cash received from customers** is 32,000 euros, while revenue is still 10,000 euros. The difference of 22,000 euros is deferred revenue, that is, payments received in advance. It is a liability, because the company still owes these customers 11 months of service

The cash flow statement starts from the net loss, adds back the items that used no cash, then adds the effects of cash arriving early or late, and so gets back to the bank balance:

| Cash flow statement | Amount (€) |
| --- | --- |
| Net loss | −14,400 |
| Depreciation added back, no cash was paid | +1,000 |
| Share-based pay added back, no cash was paid | +1,000 |
| Rise in payments received in advance, the money came first | +22,000 |
| **Operating cash flow** | **+9,600** |
| Equipment bought | −36,000 |
| Capitalized research wages | −6,000 |
| **Investing cash flow** | **−42,000** |
| **Change in cash** | **−32,400** |

The balance sheet at the end of the month is:

| Assets | € | Liabilities and equity | € |
| --- | --- | --- | --- |
| Cash | 116,000 | Payments received in advance | 22,000 |
| Equipment | 35,000 | Equity at the start of the month | 148,400 |
| Software in development | 6,000 | Net loss this month | −14,400 |
|  |  | Share-based pay | 1,000 |
| **Total** | **157,000** | **Total** | **157,000** |

Two numbers connect the three statements:

- **Net profit goes into equity**. The last line of the income statement is added to equity in the balance sheet. Share-based pay is an expense on one side and raises equity on the other, so it uses no cash and adds no liability
- **The change in cash equals the difference between the cash in the two balance sheets**. 148,400 − 32,400 = 116,000 euros

The example also shows how dangerous it is to look at one number alone. Operating cash flow is plus 9,600 euros, as if the daily business could already support itself. But 22,000 euros of it are money that customers paid in advance, and another 6,000 euros of research wages were moved to the investing section. Without these two, operating cash flow is −18,400 euros, the same as before.

## How transactions affect the three statements

In each row, only one thing happens.

| What happens | Profit | Operating cash flow | Balance sheet |
| --- | --- | --- | --- |
| Service provided, customer pays later | rises | unchanged | Receivables rise, equity rises |
| Customer pays an earlier invoice | unchanged | rises | Receivables turn into cash |
| Customer pays in advance | unchanged | rises | Cash rises, payments received in advance rise |
| Bill received, to be paid later | falls | unchanged | Payables rise, equity falls |
| Equipment bought with cash | unchanged | unchanged, recorded under investing | Cash turns into equipment |
| Equipment depreciates | falls | unchanged | Equipment falls, equity falls |
| Borrowing | unchanged | unchanged, recorded under financing | Cash rises, loans rise |
| Dividend | unchanged | usually recorded under financing | Cash falls, equity falls |

## Where it holds

The three statements can be compared only if everyone uses the same rules, and if the estimates that the rules call for are made with care. Both have their limits.

**First find out which standard applies**. The same transaction can give a different profit under different standards.

| Standard | Where it is commonly used |
| --- | --- |
| IFRS | Consolidated accounts of listed companies in the EU, and many other countries |
| US GAAP | American companies listed in the United States; private American companies often use it because investors or banks ask for it |
| National standards | Unlisted companies in many countries, for example the German HGB and the Japanese standards; companies in China use the Chinese accounting standards |

Take the German UG, a limited liability company whose registered capital may be below 25,000 euros. Its statutory accounts follow the HGB (the German Commercial Code) and do not use IFRS 15 directly. For annual fees paid in advance, the two usually give similar results: the part that belongs to the time after the closing date is shown separately and does not count as revenue of the period ([section 250 of the HGB](https://www.gesetze-im-internet.de/hgb/__250.html)).

**For the same thing, standards allow or require different treatment**. Spending on software developed in-house is the most common example:

- The HGB lets companies choose whether to capitalize intangible assets they have developed themselves, except for brands and customer lists of their own making ([section 248 of the HGB](https://www.gesetze-im-internet.de/hgb/__248.html))
- The international standards charge all spending of the research phase to expenses, and require spending of the development phase to be capitalized when all six conditions are met ([full text of the standards as published by the EU](https://eur-lex.europa.eu/eli/reg/2023/1803/oj), IAS 38, paragraphs 54 and 57)
- The American standards have separate rules for software for internal use. The new rule no longer judges by project stage; capitalization begins when management has approved the project and committed the funding, and the project is likely to be completed. It applies to years beginning after December 15, 2027, and may be adopted earlier ([ASU 2025-06 of the FASB](https://storage.fasb.org/ASU%202025-06.pdf))

So two companies with the same business can report different profits. Which standard applies to your own company and what to choose within it should be confirmed with a local tax adviser before you decide.

**Formats differ too**. Germany allows two formats for the income statement ([section 275 of the HGB](https://www.gesetze-im-internet.de/hgb/__275.html)). One of them, the total cost format, lists expenses as materials, staff and depreciation. It does not show the gross margin directly, and you have to regroup the items yourself. Companies that report under the international standards use the new IFRS 18 for years beginning in 2027 or later, and their income statement must show an “operating profit” with one common definition ([EU Regulation 2026/338](https://eur-lex.europa.eu/eli/reg/2026/338/oj)).

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| Two companies record the same thing in the same way | The standards differ, or the choices made under one standard differ | Read the accounting policies first, and put the items that differ most on the same basis |
| Estimates are close to reality | Years of use of equipment, receivables that will not be paid, investments without a market price | See whether an estimate was changed, and how much profit changed with it |
| Everything important is in the statements | Brands, customer relationships and teams built by the company itself are not listed as assets | Look separately at the number of customers, churn and the renewal rate |
| The amount in the books is close to what a sale would bring | Most equipment is recorded at cost less depreciation | Have it valued separately when you need to sell it or pledge it |
| The books follow delivery | Some countries let sole traders keep books and file tax by money received and paid, for example [the United Kingdom](https://www.gov.uk/simpler-income-tax-cash-basis); limited companies may not | File tax by the local rules, and still keep a second record by delivery to run the company |

## Links to the other principles

- **@sec-unit**: the cost of sales roughly corresponds to variable cost, and spending on sales and marketing to the cost of new customers, but the grouping has to be checked item by item
- **@sec-cash**: receivables, stock, payables and payments received in advance are all in the balance sheet, and from them you can work out how much money the company has advanced
- **@sec-capital**: invested capital and return are both calculated from the three statements, and a different way of recording gives a different return
- **@sec-incentives**: those who write the statements and those who read them want different things, so standards are needed, and independent checks as well

## Check yourself

1. The company buys a machine for 24,000 euros in cash and will use it for 4 years. By how much do profit, cash and total assets change in the month of purchase?
2. A customer pays 3,600 euros on January 1 for one year of service. At the end of March, how much revenue has been recognized, and how much is still payment received in advance?
3. A company has a net profit of 8,000 euros this month, depreciation of 2,000 euros, a rise in receivables of 15,000 euros and a rise in payables of 3,000 euros. What is its operating cash flow, and what does it tell you?
4. Equity at the start of the year is 48,000 euros. At the end of the year, assets are 90,000 euros and liabilities 35,000 euros. During the year the shareholders put in another 5,000 euros, and no dividend was paid. Did the company make a profit or a loss, and how much?
5. Two software companies have the same size and the same spending, and one has a much higher profit. What do you check first?
6. The two sides of the balance sheet are equal. Does this show that the books contain no mistake?

### Answers

1. Profit falls by 500 euros, one month of depreciation. Cash falls by 24,000 euros. Total assets fall by 500 euros, because cash turned into equipment and the equipment then lost 500 euros through depreciation.
2. Revenue 900 euros, payments received in advance 2,700 euros.
3. −2,000 euros. 8,000 + 2,000 − 15,000 + 3,000. The company makes a profit, but customers have not paid yet, and cash is falling this month.
4. A profit of 2,000 euros. Equity at the end of the year is 90,000 − 35,000 = 55,000 euros, 7,000 euros more than at the start, and 5,000 euros of this were put in by the shareholders.
5. Check whether each of them has capitalized development spending, then the years of use of equipment and the way revenue is recognized. Add capitalized spending back to expenses before you compare.
6. No. If a whole transaction is missing, if something is entered in the wrong account, or if the amount is wrong on both sides in the same way, the equation still holds. So the books also have to be checked against bank statements and documents.
