---
status: done
synopsis: "What to work out before entering the United States and Canada: how the number of orders triggers sales tax, what contract liability and insurance cost, how to write the payment terms, and why the two countries need separate decisions."
---
# North America {#sec-t-na}

The United States has the most customers and lets you write directly to companies that do not know you, so it easily becomes the first market abroad. Its costs come later: tax is calculated state by state, the liability in contracts may be very large, and no uniform law on payment terms is there to rely on. Most of Canada uses English too, but its rules are different, and in the province of Quebec the main language is French, so Canada cannot be treated as one more American state. After this chapter you can work out when you have to register for sales tax in the United States, which large customers are worth accepting, and whether to handle Canada separately.

The tables for all countries on cold email, consumption tax and cross-border contracts are in [+@sec-t-markets].

## Which assumptions change

| Assumption in the principles | In North America | Decision affected |
| --- | --- | --- |
| The alternatives are the same as at home (@sec-value) | There are more products to choose from, and customers compare you with several companies | Positioning, price |
| Only high profits attract others (@sec-competition) | The market is large and many companies enter, so a difference is harder to keep | Which small segment to start with |
| Signing a customer brings only revenue (@sec-unit) | A large customer also brings insurance, legal review and liability | Whether to accept large customers |
| A country has one set of taxes (@sec-cash) | In the United States each state sets its own; in Canada the federation and the provinces each set theirs | Bills, registration, way of charging |
| The law backs up payment terms (@sec-cash) | This book found no US federal law that sets a longest payment term between private companies | Payment terms in the contract |

What stays the same: the interview questions, the paid trial, and the calculation of unit economics.

## Market and competition

In 2026 the United States has about 41% of the world market for information technology and telecommunications and grows by 12.7%, both the highest of all markets (forecast, [Bitkom](https://www.bitkom.org/sites/main/files/2026-08/bitkom-studienbericht-halbjahreskonjunktur-2026.pdf)). By the reasoning in [+@sec-competition], a large market also attracts more companies. “We can do that too” is then of no use. The question to answer is: “For which small group of customers are we clearly better than the product they already use?”

There are three things to do:

- **Describe the type of customer more narrowly than at home**. For example, change “small accounting firms” to “small firms that keep the books of dental practices”. Make it narrow enough that you can list 50 names and say which product each of them uses now
- **Ask one more question in interviews**: “Which other products have you looked at in the past year, and why did you not choose them?” The answers are the alternatives that customers really compare you with
- **Count whom you lose to**. If you lose to the same company several times in a row, improve what only you can do first; do not start by cutting the price

The share of companies that use AI can help you judge whether you need to explain the technology. In the survey that the US Census Bureau runs every two weeks, 19.8% of businesses used AI in their business in May 2026; the share was 37% among those with 250 or more employees, 39.7% in the information sector and about 14% in retail ([Census Bureau](https://census.gov/library/stories/2026/05/ai-use-businesses.html)). The survey includes businesses with only a few employees, so it cannot be ranked against the EU’s number, which covers only companies with 10 or more. What is useful in it is the difference between industries.

## Sales tax: calculated state by state {#sec-t-na-tax}

The United States has no national VAT; the states levy sales tax. Five states have no sales tax of their own: Alaska, Delaware, Montana, New Hampshire and Oregon. Of these, only Alaska lets local governments levy one ([Tax Foundation, rates for 2026](https://taxfoundation.org/data/all/state/2026-sales-tax-rates/)). A foreign company may have to register even without an office: once its sales in a state reach the threshold, it has to collect tax from customers and pay it to that state. Business customers who use software themselves have to pay it as well; only those who show an exemption or resale certificate are not charged.

Two questions have to be answered in order: have you reached the threshold, and does this state tax software?

### Have you reached the threshold?

| State | Threshold for one year |
| --- | --- |
| Most states | 100,000 dollars |
| Some states, such as Georgia and New Jersey | 100,000 dollars, or 200 transactions |
| California, Texas | 500,000 dollars |
| New York | More than 500,000 dollars, and more than 100 transactions |

The source is the [list of the Streamlined Sales Tax Governing Board](https://www.streamlinedsalestax.org/for-businesses/remote-seller-faqs/remote-seller-state-guidance), an association of the states, viewed in December 2026. Illinois dropped the condition on the number of transactions from January 1, 2026, so check this list again every year.

For a small company, the number of transactions matters most. Suppose the software costs 100 dollars a month:

| Way of charging | Sales to 17 customers in a year | Transactions | In a state with a limit of 200 |
| --- | --- | --- | --- |
| Monthly | 20,400 dollars | 204 | Threshold reached |
| Annually | 20,400 dollars | 17 | Not reached |

The customers and the amount are exactly the same, and annual payment means 187 fewer transactions. To reach the amount of 100,000 dollars takes 84 such customers. So offering annual payment first has two advantages in the United States: the cash comes early, and registration is put off. What counts as one transaction may be stated differently from state to state.

```{figure}
//| figure: state-tiles
//| label: fig-state-tiles
//| fig-cap: "The sales tax thresholds of the states, with the same number of customers assumed in each. Illinois has dropped the condition on transactions, and DC is the District of Columbia. Thresholds as of December 2026, from the source of the table above. The numbers of customers are fictional."
```

### Is software taxed?

For software used over the internet, commonly called SaaS, the states do opposite things:

| State | Rule | For a contract of 1,200 dollars a year |
| --- | --- | --- |
| New York | Taxed ([Department of Taxation and Finance](https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/computer_software.htm)) | All 1,200 dollars are taxable |
| Texas | Taxed as a data processing service, with 20% exempt ([Comptroller](https://comptroller.texas.gov/taxes/publications/94-127.php)) | 960 dollars are taxable |
| California | Not taxed until the end of 2026; taxed from January 1, 2027 ([California Department of Tax and Fee Administration, L-1049](https://cdtfa.ca.gov/formspubs/l1049.pdf)) | 1,200 dollars are taxable from 2027 |
| Illinois | Not taxed at state level ([news report](https://news.bloomberglaw.com/daily-tax-report/illinois-dor-clarifies-non-taxable-status-of-cloud-based-ai-services)) | 0 |

The change in California affects many companies. The new rule covers prewritten software, whether downloaded or used remotely. It does not cover software made specially for one customer, or cloud platforms on which customers run their own programs. Many older sources say “California does not tax SaaS”, which holds only until the end of 2026. A foreign company has to register and collect the tax only if it sells more than 500,000 dollars a year into California, or has employees, an office or another such link there. Such a company has to decide before its bills for January 2027: add the tax on top of the price, or bear it itself. Companies that have not reached the threshold do not have to collect it, and the customer may have to declare use tax instead ([California Department of Tax and Fee Administration, L-1036](https://cdtfa.ca.gov/formspubs/l1036.pdf)). The detailed rules were still being drafted in December 2026, so check once more before you register.

### How to manage it

1. Record on every bill the state in which the customer is
2. Update a table every month: state, sales over the past 12 months, number of transactions
3. When any state reaches 70% of its threshold, ask a tax adviser. The 70% is the lead time this book suggests
4. When you are registered in more than three or four states, compare the cost of declaring yourself with that of a merchant of record, see “Merchants of record” in @sec-t-markets

## Contracts, liability and insurance {#sec-t-na-contract}

### Indemnity clauses

Business customers in the United States often require suppliers to indemnify them: if someone sues the customer because of your software, you bear the costs and the damages. The clause mostly covers infringement of intellectual property and data breaches. This is common practice in the industry; no statistics were found.

When you see such a clause, check three points: whether the indemnity has an upper limit, which matters are excluded from the limit, and whether you control the defense. An indemnity without a limit may exceed everything the company owns. Contract law is mainly state law, and how a limit of liability in a software service contract is treated depends on the state chosen. Germany is stricter about limits in standard contracts, see @sec-t-europe, so the two countries cannot share one template.

### Insurance

Large customers and public institutions ask for insurance in their purchasing forms. One example is open to the public: for technology contracts, even those below 1 million dollars, Nevada’s public university system requires cyber insurance and technology errors and omissions insurance of at least 5 million dollars per incident ([University of Nevada, Reno](https://www.unr.edu/bcn-nshe/risk/contracts/technology-contracts)). This is the requirement of one public institution and does not stand for all customers.

The premium is part of the cost of accepting large customers. Suppose a contract is worth 12,000 dollars a year, the gross margin rate is 70%, and the insurance newly bought for it costs 6,000 dollars a year:

| Number of such customers | Annual gross margin (dollars) | After the premium (dollars) |
| --- | --- | --- |
| 1 | 8,400 | 2,400 |
| 2 | 16,800 | 10,800 |
| 3 | 25,200 | 19,200 |

The first large customer brings almost no profit, and after the lawyer’s fee for negotiating the contract it may bring a loss. So either sell first to small customers who do not ask for insurance, or make sure that a second and a third large customer will follow before you take on this fixed cost. Get a quote from an insurance broker before the first purchasing form arrives.

### Automatic renewal

New York has a rule that also applies to contracts between businesses. If a contract for service, maintenance or repair of property renews automatically, the supplier has to remind the customer in person or by certified mail 15 to 30 days before the date by which the customer has to give notice of leaving. Otherwise the renewal clause cannot be enforced against the customer. Contracts that renew for only one month or less at a time are not restricted ([General Obligations Law, Section 5-903](https://newyork.public.law/laws/n.y._general_obligations_law_section_5-903)). Whether a pure software subscription belongs to this kind is not settled; a contract that includes maintenance and support is more likely to be covered.

For automatic renewals with consumers, a court set aside the federal “click to cancel” rule on procedural grounds in July 2025, and the Federal Trade Commission started making the rule again in 2026 ([Gibson Dunn](https://gibsondunn.com/ftc-restarts-negative-option-rulemaking-after-eighth-circuit-vacatur-enforcement-under-rosca-continues/)). As of December 2026, no new rule was found.

An example: a contract ends on June 30, 2027, and the customer has to give 30 days’ notice of not renewing, that is, by May 31 at the latest. The reminder has to arrive between May 1 and May 16. A simple way is to use one process for all customers who pay annually: send a written reminder about three weeks before the last day for notice, and let customers cancel by themselves. For customers in New York, add certified mail.

## Getting paid {#sec-t-na-payment}

### Put the payment terms in the contract

With no legal deadline and no legal interest to rely on, four things have to be in the contract:

- How many days after the invoice payment is due, for example 30 days
- How much interest is charged per month on late payment; states may set an upper limit
- How many days after the due date the service is suspended, for example 15 days, with written notice before the suspension
- Who bears the cost of collecting the debt

### Which way of paying to use

Of payments between businesses in 2024, counted by number, ACH made up 41%, credit cards close to 30%, debit cards 17% and checks 13% ([Federal Reserve Bank of Cleveland](https://www.clevelandfed.org/publications/payments-research-brief/2026/prb-20260921-b2b-payments)). ACH is the batch transfer between American bank accounts, and the median cost per payment is 0.25 to 0.50 dollars.

The larger the amount, the clearer the difference. Suppose the credit card fee is 2.9% plus 0.30 dollars:

| Bill | Credit card fee (dollars) | ACH fee (dollars) |
| --- | --- | --- |
| 1,200 dollars a year, paid at once | 35.10 | About 0.50 |
| 6,000 dollars a year, paid at once | 174.30 | About 0.50 |

For small amounts, credit cards are the most convenient for customers. Once the annual fee reaches several thousand dollars, offer ACH on the invoice.

### The tax form customers ask for

Before an American customer pays you for the first time, its finance department will often ask for Form W-8BEN-E. It certifies that you are a foreign company. If you do not hand it in, the payer may withhold 30% of the payment ([instructions of the Internal Revenue Service](https://www.irs.gov/pub/irs-pdf/iw8bene.pdf)). There is no single answer to which kind of income a software subscription fee is under US tax law. Filling in this form early keeps the first payment from arriving late.

## Setting up a company and hiring

This book found no federal rule that requires a foreign company to set up an American company before it can sell software. The usual order is to sign from the home country first, and set up a company once there are large customers or local employees.

One rule has already been reversed. Older sources say that all small companies in the United States have to report their beneficial owners. Since August 14, 2026, companies formed in the United States are permanently exempt from this report. A foreign company that registers directly in a state to do business there still has to report within 30 days of registering ([Federal Register](https://www.federalregister.gov/documents/2026/08/14/2026-16576/beneficial-ownership-information-reporting-requirement-revision)). If you need to do business locally, this can go into the comparison between a subsidiary and direct registration.

As for hiring, federal law does not require a reason for a dismissal, and most states let either side end the employment at any time, but anti-discrimination law, contracts and state law set further limits. Montana is an exception: after the probationary period, a dismissal without good cause is wrongful ([Montana Code, Section 39-2-904](https://archive.legmt.gov/bills/MCA/title_0390/chapter_0020/part_0090/section_0040/0390-0020-0090-0040.html)). Hiring someone in a state usually also brings duties for sales tax and payroll tax there, so the state in which your first employee lives is a tax decision too.

## Canada needs its own decision {#sec-t-na-canada}

| Item | United States | Canada | What to do differently |
| --- | --- | --- | --- |
| Cold email | No consent needed; say that it is an advertisement, offer a way to opt out | Consent needed; a work address that recipients published themselves can count as implied consent | Take addresses only from the recipient’s website; keep screenshot, date and web address |
| Consumption tax | Sales tax in each state, also charged to business customers | 5% federal, 13% to 15% combined in some provinces; registered businesses are not charged | Ask business customers for their registration number |
| Registration threshold | By state, 100,000 dollars in most | Sales to unregistered customers, 30,000 Canadian dollars in any 12 months | Usually no effect if all customers are registered businesses |
| Directors | Not checked | For companies under federal law, at least 25% of directors are resident Canadians, and at least one if there are fewer than four ([government explanation](https://ised-isde.canada.ca/site/corporations-canada/en/business-corporations/directors-and-officers)); Ontario dropped its rule in July 2021 ([provincial act](https://www.ontario.ca/laws/statute/90b16)) | Without a local director, look at companies under provincial law |
| Language | English | Quebec requires French for standard contracts | First decide whether to sell to Quebec |
| Price level, 2025, United States = 100 ([World Bank](https://api.worldbank.org/v2/country/CA/indicator/PA.NUS.GDP.PLI?format=json&date=2023:2025)) | 100 | 83.4 | Set prices in Canadian dollars; do not simply use the US dollar price |

**Sales tax has one more layer**. The provinces of British Columbia, Manitoba and Saskatchewan have retail sales taxes of their own, at 6% to 7% ([PwC](https://taxsummaries.pwc.com/canada/corporate/other-taxes)), and Quebec has its own rules too. How they apply to foreign software companies has to be confirmed province by province.

**Quebec**. Section 55 of the Charter of the French Language provides that for a contract drawn up by one party and not open to negotiation, the French version has to be given first; only after seeing it can the other party choose to sign in another language. Terms on a website are the typical example. Services to business customers also have to be available in French ([Norton Rose Fulbright](https://www.nortonrosefulbright.com/en-ca/insights/publications/2023/03/language-legislation)). Whether a foreign company with no local place of business that only takes sign-ups online is bound by this, this book has not established. So there are two choices: prepare a French contract and interface first, or do not sell to Quebec for now and wait until enough customers ask.

Whether Canada suits as the first or the second stop in North America depends on your list. If everyone who can introduce you is in Toronto, start with Ontario. If not, its market is much smaller than that of the United States and still means learning another set of rules, so it makes more sense after the United States.

## Questions to settle

Confirm with customers in interviews:

1. Which other companies have you compared in the past year, and why did you not choose them?
2. Which steps does the purchase of new software go through, and how long did legal and security review take?
3. Do you require suppliers to have insurance, and for what amount?
4. How many days does it take from receiving an invoice to paying it, and how do you pay?

Confirm with advisers: whether our product is taxed in the customer’s state; whether one charge counts as one transaction; whether tax has to be withheld from the payment; whether the limit of liability is valid in the state chosen; whether Quebec’s rules apply to us; what limits there are on dismissing employees in Canada, which this book has not checked. Have a local lawyer and tax adviser check before you sign or register.

## Exercises

1. **Registration**: a company has 18 customers in New Jersey, each paying 100 dollars a month. The threshold there is 100,000 dollars or 200 transactions. Has it been reached? What could change this?
2. **A large customer**: an American company is willing to pay 20,000 dollars a year and asks for 5 million dollars of cyber insurance and an indemnity without a limit. Your gross margin rate is 70%, and the quote for the premium is 9,000 dollars a year. Do you accept?
3. **California**: you have 30 customers in California, each paying 1,200 dollars a year, with renewal in February 2027. The owner worries about having to charge tax on top from 2027. What should be checked first?
4. **A Canadian list**: you have copied the email addresses of 100 Canadian companies from an industry directory site and are about to send cold emails. May you?

### Answers

1. **Yes**. 18 × 12 = 216 transactions, more than 200, although sales are only 21,600 dollars. With annual payment there would be only 18 transactions a year. But the year in which the threshold was reached still has to be dealt with; first ask a tax adviser from which day you have the duty. Whether software is taxed there also has to be confirmed separately.
2. **Not on these terms**. The gross margin is 14,000 dollars, and 5,000 dollars remain after the premium, which looks like a profit. The problem is the indemnity without a limit: the loss from one data breach may be many times these 5,000 dollars. You can ask for the indemnity to be limited to the insured amount, and for it to cover only infringement of intellectual property and data breaches you cause yourself. If the other side does not agree, give the deal up.
3. **First check whether you have reached California’s threshold**. 30 × 1,200 = 36,000 dollars, far below 500,000 dollars. By sales alone, there is no need to register yet. Also make sure that you have no other link with California, such as employees or an office. If you do not have to collect the tax, tell the customers all the same: they may have to declare use tax themselves. Go on recording sales every month.
4. **Not directly**. Implied consent requires that the recipients published the address themselves, did not say that they refuse such messages, and that the content relates to their role. An address in a third party’s directory does not prove that the recipient published it. Open each company’s website, find a published work address, and keep the evidence.

**Done when**: you have a table that records sales and the number of transactions by state, a draft contract that states the payment terms, the suspension of service and the limit of liability, and a quote for insurance, and you have written down whether you will do Canada now, later or not at all.
