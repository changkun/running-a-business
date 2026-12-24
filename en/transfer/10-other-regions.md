---
status: done
synopsis: "India, Australia, the Gulf states, Brazil and Mexico each have one rule that affects the decision first. After reading, you can judge for each country whether to act now, later or not at all."
---
# Other Regions {#sec-t-others}

India, Australia, the United Arab Emirates, Saudi Arabia, Brazil and Mexico have almost nothing in common, and one “plan for other regions” cannot be written for them. Each country has one rule that affects your business first, and understanding this one is often enough to decide whether to go ahead. After this chapter you can write a conclusion for each country, now, later or not at all, with the reason.

The tables for all countries on cold email, consumption tax and cross-border contracts are in [+@sec-t-markets].

## Which assumptions change

| Country | Assumption in the principles that changes | Decision affected |
| --- | --- | --- |
| India | Once customers have paid, they renew automatically (@sec-unit) | Charging monthly or annually, and how much per payment |
| Australia | Between businesses, what is signed has to be done (@sec-incentives) | Price increases, renewal and termination in online terms |
| Saudi Arabia | If a customer wants to buy, you can sell (@sec-value) | Selling to the government or to private companies |
| United Arab Emirates | There are enough customers in the country to cover the fixed cost (@sec-fixed) | Only the Emirates, or together with its neighbors |
| Brazil | What the customer pays is about what you receive (@sec-cash) | Quotes, and whether entering is worthwhile |
| Mexico | Labor cost is stable (@sec-fixed) | Budget for hiring, and how much money software can save |

## The six countries compared

| Country | GDP per person, 2025, US dollars | Price level, United States = 100 | Converted price (€) | Monthly gross margin (€) |
| --- | --- | --- | --- | --- |
| Australia | 65,369 | 90.5 | 112.8 | 82.8 |
| United Arab Emirates | 53,365 | 63.0 | 78.6 | 48.6 |
| Mexico | 13,907 | 53.7 | 67.0 | 37.0 |
| Saudi Arabia | 34,445 | 46.6 | 58.1 | 28.1 |
| Brazil | 10,713 | 45.7 | 57.0 | 27.0 |
| India | 2,670 | 22.6 | 28.2 | −1.8 |

The first two columns come from the World Bank ([price level of India](https://api.worldbank.org/v2/country/IN/indicator/PA.NUS.GDP.PLI?format=json&date=2023:2025); for the other countries, change the code). The last two are an example: the product costs 100 euros a month in Germany with a variable cost of 30 euros, and the price is converted by the price levels of the two countries. Germany’s price level is 80.2.

The price level is an average for the whole economy and not a price of software, so this table only serves to raise questions. The row for India shows the problem most clearly: at the local level, the price does not even cover the variable cost. Either sell to customers whose income is close to the international level, such as exporters of services, or first make a version with a much lower variable cost. Income per person in Saudi Arabia is more than three times that of Brazil, yet the price levels are close, which shows that income and prices have to be looked at separately.

## India {#sec-t-others-in}

### Automatic charges have a limit

The rules of the Reserve Bank of India of April 21, 2026 cover recurring charges by card, prepaid instrument and UPI, including those across borders. UPI is India’s system for instant transfers by phone; it processed 24.72 billion transactions in November 2026 ([Inc42](https://inc42.com/buzz/upi-transactions-fall-2-9-mom-to-24-72-bn-in-november/)). When customers register for the first time, an additional verification is needed. After that, a charge of up to 15,000 rupees can be made automatically; above this, the customer has to verify every single charge again ([Reserve Bank of India](https://www.rbi.org.in/Scripts/FS_Notification.aspx?Id=13374)).

This directly decides how you charge. Suppose the software costs 12,000 rupees a month:

| Way of charging | Amount per payment (rupees) | Automatic charge possible | What to do |
| --- | --- | --- | --- |
| Monthly | 12,000 | Yes | Make monthly the default for self-service customers |
| Annually | 144,000 | No, the customer has to verify again | Send the bill 30 days before it is due and have a person follow up |

@sec-t-na suggests annual payment for American customers, but self-service customers in India may be better served by monthly payment. For the same product, the way of charging can be the opposite in two countries. A renewal that was not verified looks like churn, although the customer may still want the product. So record separately how many canceled on their own initiative and how many charges did not go through.

### Tax, company and data

- **Withheld tax**. Indian tax law counts the right to use computer software as a royalty. Customers may withhold about 20% when they pay, with additional charges ([PwC](https://taxsummaries.pwc.com/india/corporate/withholding-taxes)). Whether subscription software falls under this, and whether a tax treaty can be used, is not settled; ask a tax adviser. The calculation for the quote is in @sec-t-markets
- **Consumption tax**. The rate is 18%. For registered business customers, the buyer declares it. For customers who are not registered, whatever they use the service for, the foreign seller has had to register and collect the tax since October 2023 ([RSM](https://www.rsm.global/india/sites/default/files/media/documents/RSM%20India%20Newsflash%20-%20Major%20changes%20under%20IGST%20Act%2C%202017%20effective%20from%201%20October%202023.pdf)), and there is no threshold ([India Briefing](https://www.india-briefing.com/news/oidar-compliance-india-gst-registration-ntor-rules-gstr5a-digital-tax-43951.html/)). So at first, sell only to businesses that can give you a tax number
- **Setting up a company**. Every Indian company needs a director who stays in India for at least 182 days during the financial year ([Companies Act, Section 149(3)](https://ca2013.com/149-company-to-have-board-of-directors/)). Without a reliable person in charge there, do not set one up yet
- **Payment terms**. A rule in Indian tax law pushes buyers to pay registered micro and small enterprises within 45 days at most ([Tally](https://tallysolutions.com/accounting/section-43b-h-msme-payment-rules-compliance/)). It protects small enterprises registered in India, and foreign sellers are probably not covered, so still collect payment first
- **Data**. The core duties of the Digital Personal Data Protection Act apply from May 13, 2027, including notice, consent, security and reporting of breaches ([Press Information Bureau, Government of India](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)). In principle data can be transferred out of India; the government can restrict certain countries by notice. As of December 2026, no published list was found

## Australia {#sec-t-others-au}

Australia has a high income and a high price level and uses English, so it suits direct sales. What has to change first is the contract.

### Small businesses are protected too

If one party to a standard contract is a business with fewer than 100 employees, or with turnover below 10 million Australian dollars in the previous year, the rules on unfair terms protect it. Since March 28, 2026, the highest fine for a company that violates them is the largest of 100 million Australian dollars, three times the benefit obtained, and 30% of turnover in the period concerned; turnover is used only if the benefit cannot be determined ([Australian Treasury](https://treasury.gov.au/sites/default/files/2026-06/p2026-781747.pdf)). This is a maximum and not an amount that small companies usually meet, but it shows that these terms cannot simply be copied.

The examples in the law are all things that one party may do and the other may not. Compare your own online terms:

| Common wording | Problem | Could become |
| --- | --- | --- |
| “We may change the price at any time” | Only one party can make changes | 30 days’ notice, and the customer can leave before the change takes effect |
| “We may terminate at any time; the customer must stay for a full year” | Only one party can leave | The same conditions of termination for both parties |
| “The contract renews automatically for a year” | Risky if only one party decides on renewal | A reminder before renewal, and customers can cancel by themselves |
| “Early termination requires payment of the full remaining amount” | Punishes only one party | An amount based on the actual loss, with the calculation stated |

The right-hand column only shows the direction of the change. Have a local lawyer look at it before use.

### Payment and tax

In the second half of 2025, the terms that large businesses commonly agreed with small ones were 29 days on average, actual payment came after 27.2 days on average, and 69.8% of invoices were paid within 30 days ([Payment Times Reporting Regulator](https://paymenttimes.gov.au/sites/ptrs.gov.au/files/2026-08/regulators-update-august-2026.pdf)). About 30% are still paid later than 30 days; leave room for this in the cash forecast.

Consumption tax is 10%. Digital services sold by foreign companies to consumers in Australia are taxed ([PwC](https://taxsummaries.pwc.com/australia/corporate/other-taxes)), and registration is required once sales connected with Australia reach 75,000 Australian dollars. With software for 1,200 Australian dollars a year, about 63 customers that count are enough to reach this line. Ask a tax adviser which proof business customers have to give so that they are not charged and not counted.

A private company needs at least one director who ordinarily lives in Australia ([Lawpath on Section 201A of the Corporations Act](https://lawpath.com.au/blog/corporations-act-s-201a-resident-director)). Without a reliable person there, sign contracts from abroad first.

## The Gulf states {#sec-t-others-gulf}

The United Arab Emirates and Saudi Arabia are often mentioned together, but their rules differ.

| Matter | United Arab Emirates | Saudi Arabia | What to do |
| --- | --- | --- | --- |
| Foreign ownership | In principle a mainland company can be wholly foreign-owned, except in a few strategic industries ([Hadef & Partners](https://hadefpartners.com/media/a1cdjfpw/chambers_investing-in-2026_040_united_arab_emirates.pdf)) | Full foreign ownership possible in most industries ([Middle East Briefing](https://www.middleeastbriefing.com/news/need-local-sponsor-in-uae-saudi-arabia-bahrain/)) | If someone says “you must give 51% to a local partner”, first check the date of the source |
| Selling to the government | No limit of this kind found | Government agencies must not sign with foreign companies whose regional headquarters are not in Saudi Arabia, except for contracts with an estimated value of up to 1 million riyals ([Arab News](https://www.arabnews.com/node/2633989), February 2026) | First ask for the estimated value of the contract; above the limit, sell to private companies or through a local company |
| Language | Not checked | Arabic is required in dealings with the government and state-owned entities ([CMS](https://cms.law/en/int/legal-updates/saudi-arabia-s-national-arabic-language-policy-what-businesses-need-to-know)) | Include translation in the cost of the bid |
| Tax withheld from payments | 0% at present | 15% on royalties | To receive 1,000 dollars from Saudi Arabia, quote 1,176 dollars |
| Consumption tax | 5% | 15% | At first, sell only to registered businesses |

**Saudi Arabia’s limit on government contracts** has applied since 2024 to government agencies and to funds that belong to the government. The report mentioned above lists three cases in which a contract can be signed:

- The estimated value of the contract is up to 1 million riyals, about 266,000 US dollars. The authority in charge can change or suspend this exemption
- When bids are opened, there is at most one technically qualified bid; or yours is among the best technically and its price is at least 25% below that of the second
- The agency obtained an exemption for the project before the tender; since November 2025 it can apply on Etimad, the government’s procurement platform

The Saudi government has stated that this decision does not affect business between foreign companies and private ones. The report does not say whether a small company that has no regional headquarters in any country is also restricted; ask the purchasing department before you bid. No answer was found on whether contracts between private companies need an Arabic version.

**Electronic invoices in the United Arab Emirates** have fixed dates. Businesses with turnover of 50 million dirhams or more must use them from January 1, 2027. Other businesses must use them from July 1, 2027, and have to choose a service provider by March 31, 2027 ([ZAWYA](https://www.zawya.com/en/economy/uae-fta-sets-2027-e-invoicing-deadlines-based-on-business-revenues-1439068)). If your product has to do with bills or accounting, this is a feature you must support. It is also a reason for smaller businesses to change their software in the first quarter of 2027.

Saudi Arabia requires consent before a cold email, and the United Arab Emirates should be treated as if it did too. So in both countries you depend on introductions, events and partners. How to calculate a partner’s share is in @sec-t-eastasia.

## Brazil {#sec-t-others-br}

### Customers pay about 30% more than you receive

An interpretation by the Brazilian tax authority of 2017 holds that SaaS fees paid abroad are subject to 15% withheld income tax, and that the buyer also has to pay 10% CIDE ([International Tax Review](https://www.internationaltaxreview.com/Article/3730083/Levy-of-IRRF-and-CIDE-on-the-remuneration-of-software-as-a-service-SaaS.html)). CIDE is a federal charge on money sent abroad for technology and services; in 2025 the Federal Supreme Court upheld its application to payments of this kind ([KPMG](https://kpmg.com/us/en/taxnewsflash/news/2025/11/tnf-brazil-cross-border-payments-under-agreements-without-technology-transfer-subject-to-10-percent-cide.html)).

Suppose you want to receive 1,000 dollars and the customer bears the tax:

| Step | Calculation | Amount (dollars) |
| --- | --- | --- |
| Amount before tax | 1,000 ÷ 0.85 | 1,176.47 |
| CIDE paid by the customer in addition | 1,176.47 × 10% | 117.65 |
| Total cost to the customer | Sum of the two | 1,294.12 |

```{figure}
//| figure: brazil-invoice
//| label: fig-brazil-invoice
//| fig-cap: "To receive 1,000 dollars: how the invoice reads, and the three payments the customer makes."
```

Before any other tax is counted, the customer already pays about 30% more. Customers will compare local software with 1,294 dollars, not with your quote of 1,000 dollars. So the question to ask in interviews in Brazil is: “At a total cost of 1,300 dollars a year, would you buy it?” If not, you have to lower the price, or sell through a local company, or stay out.

### Getting paid

Pix is the instant transfer system of Brazil’s central bank. In October 2026 it had 154 million private users and 14 million business users ([Brazilian government news agency](https://agenciagov.ebc.com.br/noticias/202611/pix-celebra-6-anos-como-motor-de-inclusao-e-eficiencia-financeira-em-todo-o-brasil)). It also has automatic charging for subscriptions, which handled 9.5 million payments in the second quarter of 2026 ([Finsiders](https://finsidersbrasil.com.br/giro-noticias/pix-automatico-cresce-no-1o-semestre-de-2026-diz-bc/)). Ask your payment provider whether a foreign company can connect to it directly.

### The tax system is being replaced

The reform of consumption tax starts in 2026 and is completed over several years ([Brazilian Ministry of Finance](https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria/perguntas-e-respostas/como-sera-a-transicao-para)):

| Year | Change | What to do |
| --- | --- | --- |
| 2026 | Trial: 0.9% for the federal CBS, 0.1% for the local IBS | State in quotes that tax is extra |
| 2027 | CBS is levied at the full rate; the old federal taxes PIS and Cofins are abolished | Contracts for several years signed in 2026 must allow adjustment |
| 2029 to 2032 | The old local taxes are turned into IBS step by step | Check again every year |
| 2033 | The new system is fully in force | |

Under the new rules, the Brazilian buyer pays the tax on imported services and the foreign supplier is jointly liable, which means that if the buyer does not pay, the claim may come to you ([Migalhas](https://www.migalhas.com.br/depeso/435990/reforma-tributaria-38-ibs-cbs-nas-importacoes)). How a foreign seller registers, and what the final rate for 2027 is, this book has not found. Until the tax system is stable, do not sign three-year contracts with a fixed price including tax.

The share of industrial companies in Brazil that use AI rose from 16.9% in 2022 to 41.9% in 2024 ([Brazilian government news agency](https://agenciagov.ebc.com.br/noticias/202509/de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9)). The survey includes only mining and manufacturing companies with 100 or more employees. It does not stand for small companies, and it cannot be compared with the EU’s numbers.

## Mexico {#sec-t-others-mx}

### The working week falls from 48 to 40 hours

The legal working week is being shortened year by year, and wages must not be lowered ([Infobae](https://www.infobae.com/mexico/2026/05/13/reforma-laboral-40-horas-que-deben-hacer-las-empresas-antes-de-que-arranque-la-reduccion-en-enero-de-2027/)). From January 1, 2027, employers also have to record working hours electronically ([Garrigues](https://www.garrigues.com/es_ES/noticia/mexico-reforma-laboral-reduce-jornada-40-horas-obliga-empresas-anticiparse-costes-horas)).

| Year | Longest working week (hours) | Cost per hour above 2026, wages unchanged |
| --- | --- | --- |
| 2026 | 48 | |
| 2027 | 46 | 4.3% |
| 2028 | 44 | 9.1% |
| 2029 | 42 | 14.3% |
| 2030 | 40 | 20.0% |

This rule affects two kinds of owner.

**Companies that employ people in Mexico** have to rearrange shifts. 6 employees who used to work 288 hours a week work only 240 hours in 2030, 48 hours fewer. That takes 1.2 more people, or less work. The 4.3% has to go into the budget for 2027 first.

**Companies that sell software to companies in Mexico** can work out the customer’s loss again. Software that saves working hours gains in value year by year; software that records working hours has a clear reason to be bought from 2027 on. In interviews you can ask: “Next year the working week is two hours shorter. How do you plan to get the present work done?”

### Tax

Fees paid abroad for the use of software may be subject to 25% withholding if there is no treaty ([PwC](https://taxsummaries.pwc.com/mexico/corporate/withholding-taxes)). To receive 1,000 dollars, quote 1,333 dollars. Consumption tax is 16%. Foreign providers of digital services who sell to private persons have to register and declare every month; if they do not, access to them over the internet in Mexico may be blocked temporarily ([PwC](https://taxsummaries.pwc.com/mexico/corporate/other-taxes)). How business customers are handled has not been established.

## Deciding country by country

First find the one rule that can stop the plan, and only then study the others:

| Country | Check this first | Which result makes you stop |
| --- | --- | --- |
| India | The price the target customers are willing to pay | It is below the variable cost, and you cannot make a cheaper version |
| Australia | How many actual customers you can list | You cannot name 20 companies |
| United Arab Emirates | The number of companies that fit | Not enough to break even, and no customers in neighboring countries |
| Saudi Arabia | Whether the customer is a government agency, and the estimated value of the contract | It is a government agency, the value is above 1 million riyals, there is no exception, and you have no local partner |
| Brazil | Whether customers still buy at the total cost | At 30% more, they do not buy |
| Mexico | The net amount after withheld tax | Customers do not bear the tax, and the net amount falls below the gross margin you required |

The 20 companies are a starting point this book suggests. For a country whose conclusion is “later”, write down the date and the condition for checking again, for example “July 2027, after Brazil has announced its tax rates”.

## Questions to settle

Confirm with customers in interviews:

1. The last time you bought foreign software, which additional taxes did you pay with it, and who bore them?
2. How do you pay, and can you be charged automatically?
3. In which language do the contract and the support have to be?
4. Is your budget set in local currency or in US dollars?

Confirm with advisers: whether subscription fees count as royalties in India, Saudi Arabia, Brazil and Mexico, and whether there is a tax treaty; whether the online terms are fair in Australia, and whether sales to business customers count toward the registration threshold; who declares consumption tax for business customers in Mexico; Brazil’s registration requirements for foreign sellers and its tax rate for 2027; whether private contracts in the United Arab Emirates and Saudi Arabia need an Arabic version; whether the exemption for small contracts with Saudi government agencies is still in force, and whether a small company without a regional headquarters is restricted; whether limits of liability are valid locally. Except for Australia, this book has not checked the rules on contract liability in these countries; except for working hours in Mexico, it has not checked the employment rules either. Have a local lawyer and tax adviser look at everything before you sign or hire.

## Exercises

1. **Charging in India**: the software costs 6,000 rupees a month, and there is also a plan paid by the quarter. Can the quarterly and the annual payment be charged automatically? Which would you make the default?
2. **A quote for Brazil**: you want to receive 2,000 dollars, and the customer bears the tax. Counting only the 15% withheld and the 10% CIDE, how much does the customer pay in all? The customer’s budget is 2,400 dollars. What do you do?
3. **Terms in Australia**: the online contract says “The supplier may raise the price at any time; the customer must stay for a full 12 months”. The customer is a company of 30 people. What is the problem?
4. **An opportunity in Saudi Arabia**: someone who can introduce you says that a government department wants to buy your software for 80,000 dollars a year. Your company has 5 people and no office in Saudi Arabia. What do you do first?
5. **Value in Mexico**: a customer has 10 employees entering data, each working 48 hours a week, with wages unchanged. How many hours a week will be lost in 2027? Your software can save 25 hours a week. How do you explain this to the customer?

### Answers

1. **The quarterly payment cannot, and neither can the annual one**. A quarter is 18,000 rupees and a year 72,000 rupees, both above 15,000. Make monthly the default for self-service customers; each payment of 6,000 rupees can be charged automatically. If you want the cash earlier, you can send bills to customers who pay annually and have a person follow up.
2. **About 2,588 dollars**. 2,000 ÷ 0.85 = 2,352.94, and with 10% added it is 2,588.24. This is 188 dollars above the budget. You can lower the amount you receive to about 1,855 dollars (2,400 ÷ 1.1 × 0.85) and check whether the gross margin is still enough; if it is not, do not sell.
3. **Both parts bind only one party**. A company of 30 people is protected by the rules on unfair terms. That the supplier can change the price while the customer cannot leave is very likely to be considered unfair. It could become notice in advance, with the customer allowed to leave before the new price takes effect.
4. **First establish whether this contract can be signed directly**. Ask three things: whether the customer is a government agency; what the estimated value of the contract is, and over how many years it is calculated; and whether the exemption for small contracts is still in force. 80,000 dollars is about 300,000 riyals, below 1 million riyals, so by the report of February 2026 the limit on regional headquarters does not apply. The exemption can be changed or suspended, so ask the department’s purchasing staff to confirm in writing, and find out what is required for supplier registration and documents in Arabic. Until the answers are clear, write no proposal and make no trip. If the estimated value is above 1 million riyals, see whether the department is willing to apply for an exception, or sell through a local company that already qualifies.
5. **20 hours fewer**. 10 × 2 = 20. You can say: “From 2027 you lose 20 hours a week. The software saves 25 hours a week, so you can get the present work done without hiring anyone.” These 25 hours have to be measured in a trial first; an estimate alone is not enough.

**Done when**: each of the six countries has a line with a conclusion that states the rule you checked first, what you found and the date of the source; no more than one country is marked “now”, and 5 interviews there have been arranged.
