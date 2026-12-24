---
status: done
synopsis: "Why Singapore, Malaysia, Vietnam and Indonesia cannot share one price list: first work out the gross margin left in each country, then decide on channels, payment, withheld tax and contracts."
---
# Southeast Asia {#sec-t-sea}

The digital economy of Southeast Asia is growing fast, but it is not one market. Income per person is higher in Singapore than in the United States; in Vietnam and Indonesia it is about 5,000 US dollars. The same price may be cheap in Singapore and so high in Vietnam that nobody buys. After this chapter you can work out how much gross margin your product leaves in each country, decide which country to start with, and see how price, payment and contracts have to change.

The tables for all countries on cold email, consumption tax and cross-border contracts are in [+@sec-t-markets].

## Which assumptions change

| Assumption in the principles | In Southeast Asia | Decision affected |
| --- | --- | --- |
| The ceiling is above the floor (@sec-value) | Local labor is cheap, so software saves less money and the ceiling falls; the cost of cloud services does not | Whether you can sell, and to whom |
| One set of unit economics fits all customers (@sec-unit) | The gross margin per customer differs by a factor of up to about nine among the four countries, and the affordable cost of a new customer (customer acquisition cost) differs greatly too | Channel |
| Customers can pay by credit card | QR codes and bank transfers are common | Way of being paid |
| You receive what the customer pays (@sec-cash) | Companies in Indonesia and Vietnam may withhold tax when they pay | Quotes |
| One contract in English is enough | Indonesia requires a version of the contract in Indonesian | Contracts |

## The four countries compared

As of December 2026:

| Item | Singapore | Malaysia | Vietnam | Indonesia |
| --- | --- | --- | --- | --- |
| GDP per person, 2025, US dollars | 98,814 | 13,139 | 5,066 | 5,060 |
| Price level, 2025, United States = 100 | 60.5 | 31.6 | 28.0 | 28.7 |
| Software for 1,200 dollars a year, as a share of GDP per person | 1.2% | 9.1% | 23.7% | 23.7% |
| Cold email | May be sent first; requirements for bulk sending | Prepare as if consent were needed | Express consent needed | No special rule found |

GDP per person and price level come from the World Bank ([price level of Singapore](https://api.worldbank.org/v2/country/SG/indicator/PA.NUS.GDP.PLI?format=json&date=2023:2025); for the other countries, change the code). A price level of 28 means that the same basket of goods costs about 28% of the American price in Vietnam.

For the ten countries of Southeast Asia together, transactions in the digital economy come to about 368 billion dollars in 2026, 17% more than in 2025 ([e-Conomy SEA 2026](https://services.google.com/fh/files/misc/e_conomy_sea_2026_report.pdf)). This number is the total of e-commerce, online travel, online media, transport and food delivery. It does not include what companies spend on software. It shows that consumers spend more online, and says nothing about how much business customers are willing to pay.

The same report estimates that 45% to 60% of AI use in Singapore and Malaysia comes from companies, while in Indonesia, the Philippines and Vietnam about 80% comes from private persons. If you sell AI software to companies, look at the first two countries first.

## Price: first work out what gross margin is left {#sec-t-sea-price}

By [+@sec-value], the ceiling of a price comes from the money the customer saves. Where wages are low, saving the same 8 hours saves less money. The floor comes from your variable cost. Cloud services, model calls and payment fees are paid in dollars or euros, and they do not get cheaper because the customer is in Vietnam. The ceiling falls, the floor stays, and the room between them becomes very narrow.

Suppose the product costs 100 euros a month in Germany, with a variable cost of 30 euros and monthly churn of 5%. Converting the German price to the four countries by the World Bank’s price levels gives:

| Country | Converted price (€) | Monthly gross margin (€) | Gross margin from one customer in all (€) |
| --- | --- | --- | --- |
| Germany | 100.0 | 70.0 | 1,400 |
| Singapore | 75.4 | 45.4 | 909 |
| Malaysia | 39.4 | 9.4 | 188 |
| Indonesia | 35.8 | 5.8 | 116 |
| Vietnam | 34.9 | 4.9 | 98 |

The last column is also the most that a new customer may cost. In Germany you can spend 560 euros on a customer and still make a profit. In Vietnam there is no profit left once you have spent 98 euros. One sales call of half an hour and one quote may use up this money. So the problem is not how large a discount to give; it is that the original way of selling does not work here.

There are four ways to change this:

1. **Change the customer**. Look for foreign-owned companies, exporters or large companies, whose wages and losses are closer to those of your customers at home
2. **Change the unit**. Charge by store or by number of transactions, so that the price follows the benefit to the customer
3. **Lower the variable cost**. Make a version without support by people and with less use of models. If the variable cost falls to 10 euros, the gross margin in Vietnam rises from 4.9 euros to 24.9 euros, and the total from one customer is about 498 euros
4. **Change the channel**. Let customers sign up and start by themselves, and have a local partner provide support

If none of the four is possible, do not enter the country. The price level is an average for the whole economy, not a price of software. It serves to find the problem. The most that customers are willing to pay has to be found out in interviews.

One more thing to guard against: customers in other countries will see the price list of a low-price country on the internet. Prices can only differ if the versions differ, for example if the local version is only in the local language or has only the basic features.

## Which country to start with

A natural idea is to start with Singapore, because of English, high income and clear rules. First check whether it suits you:

| Question | Singapore | If the answer is unfavorable |
| --- | --- | --- |
| Are there enough customers? | The country is small; first count the companies that fit | Treat it as a place for testing, not as the main market |
| Can the results be used in neighboring countries? | Income is 19.5 times that of Vietnam, so results are hard to carry over | If your target is Vietnam, interview in Vietnam directly |
| Can you make contact directly? | Yes, with further requirements for bulk sending | Write to companies one by one |

Singapore can show that your product sells abroad to customers who speak English. It cannot show that Southeast Asia is willing to buy. For a product aimed at Vietnam or Indonesia, the interviews have to be done there.

The limits for bulk email in Singapore are in the table in @sec-t-markets-email; the yearly limit is 10,000 emails of the same kind. With 250 working days a year, 40 emails a day reach it. Companies that send with bulk tools will pass it soon; companies that write to others one by one usually will not.

## Getting paid {#sec-t-sea-payment}

If you accept only credit cards, you may lose some customers. By June 2026, QRIS, Indonesia’s QR code standard, had 65.77 million users and 44.86 million merchants, 96.68% of them micro and small businesses ([Katadata, reporting Bank Indonesia](https://katadata.co.id/finansial/keuangan/6a9e3b775a371/bi-transaksi-qris-tembus-15-miliar-hingga-juli-2026)). Users from Singapore, Thailand, Malaysia, Japan, South Korea and China can also pay in Indonesia by scanning with their own apps ([Antara](https://en.antaranews.com/news/433020/indonesia-inbound-digital-payment-surge-to-345m-via-cross-border-qr)).

So when you charge small merchants in Indonesia, ask the payment company three things: whether it supports QRIS and local bank transfers; whether it can renew automatically; and what it charges for converting the money into your currency. QR code payments mostly need the customer to act each time, so subscriptions go unpaid because people forget. Without automatic charging, billing for half a year or a year is less trouble than reminding customers every month. This is an inference, and you have to check it with your own data: record the share that pays within 7 days of the due date.

Singapore, Malaysia and Vietnam have instant transfer and QR code systems of their own. This book found no usage numbers that could be quoted; ask customers in interviews how they pay.

No reliable number was found either for how many days companies in the four countries take on average to pay each other. For the first contracts, always take payment before you open access.

## Tax: who withholds, and how much {#sec-t-sea-tax}

| Country | When a business customer pays | How to write the quote |
| --- | --- | --- |
| Singapore | The 9% goods and services tax is not charged if the customer gives a tax number | State the price without tax and keep the tax number |
| Malaysia | Once you are registered, 8% service tax is charged in addition, to businesses and private persons alike | Write “plus service tax” |
| Vietnam | The buyer withholds VAT and corporate income tax | State who bears the tax |
| Indonesia | The buyer generally withholds 20% income tax, less under a tax treaty ([PwC](https://taxsummaries.pwc.com/indonesia/corporate/withholding-taxes)) | Quote so that the net amount after tax is right, or state that the buyer bears it |

**Registration in Singapore** has two conditions that must both be met: worldwide turnover above 1 million Singapore dollars, and sales to unregistered customers above 100,000 Singapore dollars in a year. If software for 100 Singapore dollars a month is sold to 50 small companies that are not registered, that is 60,000 Singapore dollars a year, and there is no need to register. If it is sold to 90, that is 108,000 Singapore dollars a year, and if worldwide turnover is above its line too, you have to register.

**Registration in Malaysia** depends on whether sales within 12 months exceed 500,000 ringgit. With software for 300 ringgit a month, it takes 139 customers to get there.

**Vietnam**’s rates are not for you to guess. For ordinary foreign digital services, VAT has been 10% since July 2025. There is also a temporary measure that lowers it by 2 percentage points in general, until December 31, 2026; without an extension the original rate returns, and whether the measure applies has to be checked item by item. For software products and software services, there is a separate rule on exemption ([PwC](https://taxsummaries.pwc.com/vietnam/corporate/withholding-taxes)). Which of these an online software subscription falls under has not been established. It is among the questions at the end of this chapter; do not quote a price including tax before you have a written answer.

**Indonesia**: with 20% withheld, quote 1,250 dollars to receive 1,000 dollars; the calculation is in @sec-t-markets. The contract has to state who bears the tax. If there is a tax treaty, first apply to your own tax authority for a certificate of residence and send it to the customer. Have this certificate ready before the first invoice.

```{figure}
//| figure: shelf-five-countries
//| label: fig-shelf-five-countries
//| fig-cap: "Software for 100 euros a month in Germany, converted to the four countries by price level, and where the customer’s money goes. For Indonesia the contract is assumed not to say who bears the tax. Customers in Vietnam withhold tax too; the rate has not been established and is left out. Fictional numbers."
```

## Contracts and data {#sec-t-sea-contract}

**Indonesian**. The law requires contracts with an Indonesian party to be in Indonesian; where there is a foreign party, English can be used as well. A 2023 circular of the Supreme Court tells judges that a missing Indonesian version is generally no reason for annulling a contract, unless it can be proved that one party caused this in bad faith ([Allen & Gledhill](https://www.allenandgledhill.com/publication/articles/27240/supreme-court-of-indonesia-provides-guidance-on-indonesian-translations-of-agreements)). The way to do it is to prepare a bilingual contract and state which version prevails. One translation can be used for many customers, and the cost is very small once it is divided by the number of customers.

**Disputes**. All four countries are contracting states of the New York Convention, so recognition of an arbitral award can be requested there, see @sec-t-markets. For a contract of a few hundred dollars a year this has no practical meaning; payment in advance is more reliable.

**Data in Singapore**. If you transfer personal data abroad, you have to make sure that the recipient provides protection comparable to that under local law; this can be agreed by contract ([2021 decision of the Personal Data Protection Commission](https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Commissions-Decisions/Decision---NUI-and-NewRIIS--23062021.pdf?la=en)). The commission’s guidelines of 2017 require the contract to state to which countries the data may be transferred ([Chapter 19 of the guidelines](https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Advisory-Guidelines/the-transfer-limitation-obligation---ch-19-(270717).pdf)). If your servers are in Europe, put this into the data processing agreement. This book has not checked the rules on cross-border transfer in Malaysia, Vietnam and Indonesia one by one.

## Setting up a company

Sell from abroad first, and then see whether a company is worthwhile. The hurdles differ greatly among the four countries:

| Country | The first requirement you meet |
| --- | --- |
| Singapore | At least one director who ordinarily lives in Singapore; a company secretary appointed within 6 months of registration ([ACRA](https://www.acra.gov.sg/register/business/registering-different-business-structures/local-company/appointing-company-directors-other-key-officers/)) |
| Malaysia | A private company needs at least one director whose principal place of residence is in Malaysia ([Companies Act 2016, Section 196](https://www.ssm.com.my/Pages/Legal_Framework/Document/Act%20777%20Reprint.pdf)) |
| Vietnam | Generally no minimum capital, except in regulated industries; since March 1, 2026, foreign investors who meet the conditions can register the company first and the investment afterwards ([WFW](https://www.wfw.com/articles/vietnams-law-on-investment-2025-immediate-recalibration-of-the-fdi-framework/)) |
| Indonesia | Paid-in capital of a foreign-owned company of at least 2.5 billion rupiah for each type of business, lowered from 10 billion in October 2025; it has to stay in the account for 12 months, unless it is used to buy assets or for daily operations; the total investment for each type of business still has to exceed 10 billion rupiah ([Withers](https://www.withersworldwide.com/en-gb/insight/read/indonesia-eases-foreign-capital-rules-key-takeaways-from-bkpm-regulation-no-5-of-2025)) |

10 billion rupiah is about 640,000 US dollars (as converted by Withers). For a small company with sales of a few tens of thousands of dollars a year, a company in Indonesia does not pay. In Singapore the obstacle is the local director. You can ask a service firm to provide one; include the annual fee in your fixed cost, and find out what powers this director has.

Whether Vietnam limits foreign ownership in software and cloud services, this book has found no clear answer; the employment rules of the four countries have not been checked either.

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| One price list for four countries | Too cheap in Singapore, and nobody buys in Vietnam | Work out ceiling and gross margin for each country |
| Looking only at the growth in users | Many users, few paying companies | Count the companies that have paid |
| Quoting in dollars without mentioning withheld tax | You receive 20% less | State the net amount and who bears the withheld tax |
| Answering low income with discounts | Gross margin near zero; more customers only mean more work | First lower the variable cost or change the customer |
| Going straight to Indonesia after testing in Singapore | Price, payment and language all have to start again | Interview separately in the target country |

## Questions to settle

Confirm with customers in interviews:

1. How many people do this work now, and how much do you spend on their wages each month in all?
2. For which foreign software have you paid, and how did you pay?
3. Does your finance department have to withhold tax when it pays, and which documents do you need from us?
4. Paying monthly, every half year or annually: which is easiest to get approved?

Confirm with advisers: whether subscription software is exempt from VAT in Vietnam; whether customers in Vietnam can sign and pay in foreign currency; whether the payment from Indonesia is of the kind that is subject to withholding, and who declares VAT for business customers; whether the ban on sending unsolicited commercial messages in bulk that Malaysia passed in 2025 is in force; the local rules on cross-border data, foreign ownership and employment. Have a local lawyer and tax adviser check once before you sign.

## Exercises

1. **Gross margin**: a product costs 80 euros a month at home, with a variable cost of 25 euros. You estimate that customers in Malaysia pay 35 euros at most. Monthly churn is 5%. How much can you spend at most to win a customer? Does this suit salespeople who visit companies one by one?
2. **A quote**: a customer in Indonesia agrees to pay 1,500 dollars a year, and the contract does not mention tax. With 20% withheld, how much do you receive? What should you quote to receive 1,500 dollars?
3. **Registration**: a company has worldwide turnover of 2 million Singapore dollars. In Singapore it has 70 customers who are not registered for goods and services tax, each paying 120 Singapore dollars a month. Does it have to register?
4. **Judgment**: a report says that the digital economy of Southeast Asia grows by 17% in 2026. The owner says: “So our software revenue can grow by 17% a year too.” What is wrong?

### Answers

1. **200 euros at most; it does not suit them**. The gross margin is 35 − 25 = 10 euros, in all 10 ÷ 5% = 200 euros. The time and travel for visiting one customer very likely cost more. You can let customers sign up by themselves, or sell through a local partner who already has these customers, or first lower the variable cost.
2. **You receive 1,200 dollars and should quote 1,875 dollars**. 1,500 × 0.8 = 1,200; 1,500 ÷ 0.8 = 1,875. You can also apply for the lower rate under a tax treaty.
3. **It has to register**. 70 × 120 × 12 = 100,800 Singapore dollars, more than 100,000; worldwide turnover is also above 1 million. Both conditions are met. If a few of the customers are in fact registered, their share no longer counts once you have their tax numbers, and you may fall below the threshold. So first ask every customer for its tax number.
4. **There are three mistakes**. 17% is the growth of consumer transactions in the whole region. It includes e-commerce, travel and food delivery, and does not include software bought by companies. The four countries differ greatly, so an average cannot be used for one of them. And growth of a market is not growth in the revenue of one company, which depends on how many customers you can win.

**Done when**: you have worked out an estimated price, the monthly gross margin and the most that a new customer may cost for each of the four countries, crossed out those where the gross margin is too low, and for the first of the remaining countries written down the way of being paid, the clause on withheld tax and 5 people to interview.
