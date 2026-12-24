---
status: done
synopsis: "Three questions to answer before entering China, Japan and South Korea: how the law lets you operate, who finds the customers, and how the money reaches you. Then choose between doing it yourself, finding a partner and staying out for now."
---
# East Asia {#sec-t-eastasia}

China, Japan and South Korea are all large markets, and none of them is easy to sell to directly from abroad. All three require consent before a cold email, or leave only a very narrow exception. China also has business licenses, and Japan requires foreign companies that do business continuously to register. So in East Asia the first question is what you are allowed to do, the second is who does it, and only then comes the price. After this chapter you can choose one of three ways: do it yourself, find a local partner, or stay out for now.

The tables for all countries on cold email, consumption tax and cross-border contracts are in [+@sec-t-markets].

## Which assumptions change

| Assumption in the principles | In East Asia | Decision affected |
| --- | --- | --- |
| A deal happens when both sides want it (@sec-value) | The law has to allow it too: licenses, registration, data leaving the country | Whether to enter |
| Customers have some confidence in you (@sec-value) | A foreign company has no support and no reference customers in the local language, so confidence is lower | Whether a local partner is needed |
| You win customers yourself (@sec-unit) | You cannot write to them directly and usually depend on introductions and partners | Cost of a new customer (customer acquisition cost), revenue share |
| A partner will act in your interest (@sec-incentives) | The partner also sells other companies’ products, and holds the customer relationship | Term, data and price in the contract |
| You receive what the customer pays (@sec-cash) | Customers in China have to withhold tax when they pay, and often need a local invoice | Quotes, whether to set up a company |

## The three countries compared

As of December 2026:

| Item | China | Japan | South Korea |
| --- | --- | --- | --- |
| Share of the world market for information technology and telecommunications, 2026 forecast ([Bitkom](https://www.bitkom.org/sites/main/files/2026-08/bitkom-studienbericht-halbjahreskonjunktur-2026.pdf)) | 11% | 4.5% | Not listed separately |
| GDP per person, 2025, US dollars (World Bank) | 13,862 | 35,951 | 36,408 |
| Price level, 2025, United States = 100 ([World Bank](https://api.worldbank.org/v2/country/JP/indicator/PA.NUS.GDP.PLI?format=json&date=2023:2025)) | 47.3 | 64.9 | 57.4 |
| Cold email | Express consent needed | Consent needed, except for businesses that publish their address as the rules require | Express consent needed |
| What to check first | Whether the product needs a value-added telecommunications license | Whether this counts as “doing business continuously” | Whether the product uses AI |

The price level says what percentage of the American price the same basket of goods costs locally. Software that sells for 100 dollars in the United States would, converted at this ratio, cost about 65 dollars in Japan, about 57 dollars in South Korea and about 47 dollars in China. It is an average for the whole economy. It can only serve as a starting point before the interviews, not as the price customers are willing to pay.

```{figure}
//| figure: three-counters
//| label: fig-three-counters
//| fig-cap: "What to have ready before the first sale when selling software to the three countries from abroad. As of December 2026; the details are in the sections on each country below."
```

## Who sells: you or a partner {#sec-t-eastasia-partner}

A local partner can be a reseller, a systems integrator, or a software company that already serves the same type of customer. It brings the language, the customer relationships and the licenses, and takes part of the revenue in return.

Compare with numbers. Suppose the price is 100 euros a month, the variable cost 30 euros and monthly churn 5%. Doing it yourself means hiring a salesperson who speaks the local language, and a new customer costs 1,500 euros. With a partner, you spend only 300 euros per customer on supporting the partner. These numbers are assumptions:

| Way | Monthly gross margin (€) | Payback time (months) | Gross margin from one customer in all (€) | After the cost of a new customer (€) |
| --- | --- | --- | --- | --- |
| Yourself | 70 | 21.4 | 1,400 | −100 |
| Partner takes 30% | 40 | 7.5 | 800 | 500 |
| Partner takes 50% | 20 | 15.0 | 400 | 100 |

The partner takes 30% of the revenue, and yet each customer goes from a loss of 100 euros to a profit of 500 euros, because the cost of a new customer falls by more. When the partner’s share is above 55%, this way makes no profit either. Work out this line with your own numbers before you negotiate the share. The method is in [+@sec-unit].

A partner’s interests differ from yours, and the contract has to settle four things:

- **Term and exclusivity**. For exclusivity, state the sales that have to be reached to keep it; if they are not reached, it automatically becomes non-exclusive
- **Customer list**. The partner gives you the customers’ names and renewal dates every month. Without this list, changing partners means starting again
- **Final price**. Know what the partner charges customers; otherwise you cannot judge whether the price is right
- **After the end**. Who goes on serving the customers when the contract ends, and how the data are handed over

First try for 6 months with one partner and 3 to 5 customers, and only then negotiate a long-term contract.

## China {#sec-t-eastasia-cn}

### Check licenses before you develop

To offer cloud software in mainland China, first establish whether a license for value-added telecommunications business is needed. The license depends on the type of business, and the regulations have no type called “SaaS”. So there is no answer in one sentence; your product has to be compared with the types one by one.

Since April 2024, trials in Beijing, in designated areas of Shanghai, in Hainan and in Shenzhen have removed the limits on the foreign share for some types of business, including data centers, online data processing and transaction processing, and part of information services ([Ministry of Industry and Information Technology](https://www.miit.gov.cn/zwgk/zcjd/art/2024/art_9353899fff044cc6b0a6b0d8f72dfed0.html)). By early June 2026, 166 companies with foreign investment had received approval under the trials ([news from the ministry](https://gxt.fujian.gov.cn/zwgk/xw/hydt/xydt/202606/t20260604_7156561.htm)). What has been removed is the limit on the foreign share. The license is still there: a foreign company still has to set up a company in China and obtain approval.

So there are three ways:

| Way | Whom it suits | What it costs |
| --- | --- | --- |
| A local company with a license provides the service | Small companies that want to test first | A share of revenue; the partner holds the customer relationship |
| Set up a company in a trial city and apply for approval | Companies that already have customers and plan to stay | Time and fixed cost |
| Do not serve mainland China | When the category cannot be established or the amount is not worth it | Giving up this market |

### Data leaving the country

If your software stores data about a Chinese customer’s employees or clients outside China, that is a cross-border transfer of data. It is a separate matter from the license and has to be checked separately. For an ordinary company, the personal information provided abroad is counted from January 1 of each year:

| Number of people | What has to be done |
| --- | --- |
| Fewer than 100,000, no sensitive information | Exempt from the three procedures |
| 100,000 or more but fewer than 1 million; or sensitive information on fewer than 10,000 | Sign the standard contract and file it, or obtain certification |
| 1 million or more; or sensitive information on 10,000 or more | Apply for a security assessment |

The source is the [Provisions on Promoting and Regulating Cross-Border Data Flows](https://swt.fujian.gov.cn/mqchzhfwpt/tzfwcpch/fwch/sjch/zcfg/202609/t20260905_7209588.htm), in force since March 22, 2024. Important data always need an assessment, whatever the number of people.

The three procedures are the ones in the right-hand column: standard contract, certification and security assessment. Data necessary for performing a contract with the individual, or for lawfully managing employees across borders, can be exempt as well (Article 5 of the provisions). Duties remain even with an exemption: tell the individuals who receives their data and for what purpose, obtain separate consent where consent is the legal basis, and carry out a personal information protection impact assessment beforehand ([Personal Information Protection Law, Articles 39 and 55](https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm)).

The number of people is added up for the party that provides the data abroad. Suppose your company or partner in China stores all the data abroad, and each business customer has data on 200 people: 300 customers make 60,000 people, still in the first row; 600 customers make 120,000, and the standard contract or certification is needed. If each customer stores its own data in your system abroad, the number may be counted for each customer separately; ask a local lawyer about this. With few customers, the license will become a problem before the number of people does. The exception is sensitive information, such as data on health and financial accounts: a single record puts you in the second row.

### Quotes and payment

When customers in China pay abroad, they have to hold back 6% VAT. If the tax authority classifies the payment as a royalty and there is no treaty, 10% income tax is withheld as well, see @sec-t-markets. If the contract says “total price 100,000 yuan, tax included”, and the amount before tax is calculated first and then 10% is taken off, you receive 100,000 ÷ 1.06 × 0.9 = 84,906 yuan. To receive 100,000 yuan, the price including tax has to be 100,000 ÷ 0.9 × 1.06 = 117,778 yuan.

Customers in China often need a local invoice as well. A foreign company that is not registered for tax in China probably cannot issue a fully digital e-invoice (shudian fapiao), the electronic invoice issued uniformly through the tax system. This is an inference and has not been checked against a regulation. If the customer insists on such an invoice, you have to go through a partner or set up a company.

For payment terms you have to rely on the contract. China has a regulation that requires large companies buying from small and mid-sized ones to pay within 60 days of delivery; where nothing is agreed, late payment carries interest of 0.05% a day, equivalent to 18.25% a year ([Regulations on Ensuring Payments to Small and Medium-Sized Enterprises](https://www.gov.cn/zhengce/content/202503/content_7015401.htm), in force since June 1, 2025). But it protects companies set up in China, and a company selling software from abroad is not covered. So collect payment in advance.

### Setting up a company and hiring

In a limited liability company, the capital subscribed has to be paid in full within five years of the company’s founding ([Company Law, Article 47](https://www.gov.cn/yaowen/liebiao/202312/content_6923395.htm), since July 1, 2024). Do not set the registered capital too high: whatever you write down, you have to provide within five years.

A dismissal needs a reason recognized by law. If the employee is not at fault, for example still cannot do the job after training, you have to give 30 days’ notice or pay one extra month’s wage, and pay severance of one month’s wage for each year worked ([Labor Contract Law, Articles 40, 46 and 47](https://fgk.chinatax.gov.cn/zcfgk/c100009/c5193025/content.html)). A part of a year under six months counts as half a month’s wage, and six months or more but less than a year counts as a full year. If the monthly wage is above three times the local average, three times the average is used, for at most 12 years. For an employee with a monthly wage of 20,000 yuan, not above three times the average, who has worked 2 years and 7 months, severance is 3 months’ wages, or 60,000 yuan; without notice, one more month is added, 80,000 yuan in all. Include this money in your calculation before you hire.

## Japan {#sec-t-eastasia-jp}

### Registration before doing business continuously

A foreign company that wants to do business continuously in Japan first has to appoint representatives in Japan, at least one of whom has a residence there, and register. Before registration it must not do business continuously ([Ministry of Justice](https://www.moj.go.jp/MINJI/minji07_00275.html)). The official page does not say whether selling software to Japanese companies only from abroad counts as this. Someone who can answer is a local judicial scrivener (shihō shoshi), a professional who handles registrations.

If registration really is needed, compare two ways. Registering the foreign company directly takes a representative who lives in Japan. If you set up a Japanese company, the representative director need not live in Japan and need not be Japanese ([Ministry of Justice](https://www.moj.go.jp/MINJI/minji06_00104.html)). Without people on the spot, a subsidiary may in fact be easier.

### Consumption tax depends on how you sell

Japan divides the services that foreign companies provide over the internet into two kinds. For those aimed at businesses, the Japanese buyer declares the tax; for the others, the seller does. The actual terms of the deal decide the kind. If you negotiate individually and sign a separate contract that states business use, the service counts as aimed at businesses. If anyone can order on the website, it is treated as aimed at consumers, even if the site says “for businesses” ([questions and answers of the National Tax Agency, question 3](https://www.nta.go.jp/publication/pamph/pdf/cross-QA.pdf)).

| Way of selling | Who declares the 10% consumption tax | What you have to do |
| --- | --- | --- |
| Negotiating and signing with each company | The Japanese buyer | Tell the customer beforehand that the buyer declares it |
| Self-service purchase on the website | You | Record sales, and declare once the threshold is reached |
| Selling to consumers through a designated large platform | The platform | Confirm that the platform is on the list of designated ones |

The threshold is taxable sales of more than 10 million yen in the base period, counting only the kind in the table that you declare yourself. The base period is usually the business year two years earlier. There are further exceptions for foreign companies, and you may have to declare earlier; ask a tax adviser. With a self-service subscription of 5,000 yen a month, 167 customers pass this line in a year. Business customers will also ask whether you are a registered issuer of qualified invoices, because this decides whether they can deduct the tax. So if all your customers are companies, signing contracts can save you part of the tax work.

### Payment and rules

A common way of paying among Japanese companies is to close the account at the end of the month and pay at the end of the next ([explanation by freee](https://www.freee.co.jp/kb/kb-accounting/payment-site/)). A customer who signs at the beginning of a month may make the first payment almost two months later. Write the cash forecast accordingly.

On January 1, 2026, the Subcontract Act (Shitauke-hō) was renamed and amended; its new short name is Toriteki-hō. It requires larger companies that commission work to pay within 60 days of receiving the result, forbids payment by promissory note, and sets interest of 14.6% a year on late payment ([Japanese government public relations site](https://www.gov-online.go.jp/article/202511/entry-9983.html)). It is aimed at deals such as commissioned manufacturing and commissioned programming. Standard software subscriptions are probably not covered; check it if you develop software to order for a customer.

Japan’s AI Act has been fully in force since September 1, 2025. Its main aim is promotion, it has no penalties, and businesses have to make an effort to cooperate with the government’s measures ([full text of the act](https://laws.e-gov.go.jp/law/507AC0000000053)). The amendment of the Act on the Protection of Personal Information was promulgated on July 17, 2026. As of December 2026, the detailed rules for it were still being drawn up ([Personal Information Protection Commission](https://www.ppc.go.jp/personalinfo/legal/r8kaiseihogohou)); when you enter, check whether it is in force.

Before you hire, know that a dismissal without objective and reasonable grounds is void ([Ministry of Health, Labour and Welfare](https://www.mhlw.go.jp/bunya/roudoukijun/faq_roudoukeiyakuhou_04.html)). So it is best to hire the first employee only after the number of customers is stable.

## South Korea {#sec-t-eastasia-kr}

**Check AI features first**. The AI Basic Act has been in force since January 22, 2026. Services that use generative or high-impact AI have to tell users beforehand, and it has to be recognizable that generated content comes from AI ([summary by the International Trade Administration, US Department of Commerce](https://www.trade.gov/market-intelligence/south-korea-ai-basic-act)). During a grace period of at least one year from that date, there are generally no investigations and no fines ([website of the South Korean government](https://www.korea.net/NewsFocus/policies/view?articleId=286183)). The grace period may end on January 22, 2027 at the earliest; before you enter, check whether it has been extended. The duty to appoint a domestic agent is aimed at companies of a size such as 1 trillion won of total revenue in the previous year. What a small company mainly has to do is inform and label.

**Fines for personal data have become heavier**. Since September 11, 2026, the upper limit of fines has risen from 3% to 10% of total revenue in three cases: a repeated violation within three years through intent or gross negligence; intent or gross negligence that affects 10 million people or more; and a leak caused by not carrying out an order to correct ([Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/south-korea-amends-privacy-law-to-authorize-fines-of-up-to-10-of-total-revenue)). In all other cases the old limit still applies. If your software holds personal data of customers in South Korea, first check who can access them.

**You cannot win customers with cold emails**. Since October 1, 2026, companies that run networks or information services and send advertising illegally can be fined up to 6% of the related sales ([Byline Network](https://byline.network/2026/11/30-628/)). Ask a local lawyer whether a foreign software company counts as one of these. If someone has only made an inquiry or signed up, do not take that as consent.

**Tax**. A foreign company that sells electronic services to customers not registered for VAT has to use simplified registration and charge 10%; this does not apply to registered businesses ([PwC](https://taxsummaries.pwc.com/republic-of-korea/corporate/other-taxes)). So at first, sell only to businesses that can give you a registration number.

**Setting up a company and hiring**. A company counts as a foreign-invested company, with the treatment that goes with it, only if a foreigner invests 100 million won or more and acquires 10% or more of the voting shares ([Invest Korea](https://www.investkorea.org/ik-kr/cntnts/i-140/web.do)). Companies with 5 or more regular employees must not dismiss anyone without just cause; those with fewer than 5 are generally exempt ([Korea Herald](https://www.koreaherald.com/article/10907118)).

## How to read the AI numbers of the three countries

The published numbers of the three countries measure completely different things and cannot be ranked:

| Country | Number | What it says |
| --- | --- | --- |
| Japan | 86.4% | In the survey for fiscal 2025, leaving out companies that answered “don’t know” about their policy on use, the share using generative AI in at least one kind of work ([white paper of the Ministry of Internal Affairs and Communications](https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/r08/html/nd121130.html)) |
| South Korea | 27.3% | The share of AI among all the new technologies that companies have adopted, not the share of companies using AI ([Electronic Times](https://etnews.com/20261217000228)) |
| China | Not found | No rate of use by companies from the national statistics office was found |

When you see a number like these, first ask three questions: who was surveyed, what was asked, and which answers were removed. The Japanese number leaves out some of the companies, so it cannot be put as “86% of companies in Japan use AI”.

## Which way to choose

| Your situation | Choice |
| --- | --- |
| Someone in the team speaks the local language, and you have people there who can introduce you | Do it yourself, starting by signing remotely |
| The product fits, but nobody speaks the language, or a license is needed | Find one partner and try for 6 months |
| You cannot say which license category applies, or cannot list 10 actual customers | Stay out for now, and write down a date in a year to check again |
| There are opportunities in all three countries | Start with the one where language is the smallest obstacle; do not do them all at once |

A common mistake is to translate the product first and check the license afterwards. Translation and a local version may be a large expense. They should come after the legal questions have answers and at least 3 customers have taken action.

## Questions to settle

Confirm with customers in interviews:

1. Have you bought software from a foreign company? Did you buy it directly, or through whom?
2. Can you pay without a local invoice?
3. Interface, contract and support: which of them has to be in the local language?
4. When something goes wrong, how soon do you expect an answer in the local language?

Confirm with advisers: which type of telecommunications business the product belongs to in China; whether selling to Japanese companies from abroad requires registration; whether a fully digital e-invoice can be issued without tax registration in China; which taxes are withheld from this payment, and whether a tax treaty can be used; what has to be done when data are stored abroad, and for whom the number of people is added up; whether South Korea’s fines for illegal advertising apply to foreign software companies. This book has not checked the rules on limits of liability in business contracts in the three countries; have a local lawyer read the contract before you sign.

## Exercises

1. **A partner’s share**: the price is 80 euros a month, the variable cost 20 euros and monthly churn 4%. Winning a customer yourself costs 1,600 euros; through a partner it costs only 200 euros, and the partner wants 40%. Which way earns more per customer?
2. **A quote**: a customer in China has a budget of 50,000 yuan, and the contract says tax included. Suppose only 6% VAT is taken off. How much do you receive? And if 10% income tax is withheld as well?
3. **Way of selling**: a company sells software to businesses in Japan. They can order on the website by themselves or sign a contract. There are now 150 self-service customers, each paying 5,000 yen a month. What should the company consider before it grows further?
4. **Order**: the owner plans to spend 40,000 euros on a Chinese version of the product, and then to go to a trade fair in China. How would you change this plan?

### Answers

1. **The partner**. Yourself: the gross margin is 60 euros, in all 60 ÷ 4% = 1,500 euros; minus 1,600 euros, that is a loss of 100 euros. Partner: you receive 80 × 60% = 48 euros, the gross margin is 28 euros, in all 28 ÷ 4% = 700 euros; minus 200 euros, that is a profit of 500 euros.
2. **47,170 yuan; 42,453 yuan**. 50,000 ÷ 1.06 = 47,170; multiplied by 0.9, that is 42,453. State in the quote whether the price is before or after tax.
3. **Self-service customers are treated as consumers, and the company declares the tax itself**. 150 × 5,000 × 12 = 9 million yen, close to 10 million yen; 17 more customers will pass it. The company can first ask a tax adviser when the duty begins, and then decide whether to register or to move its business customers to individually signed contracts.
4. **First check license and data, then interview, and translate last**. Step 1: spend a small amount on advice to establish the category of the product. Step 2: use the present version with a presentation in Chinese, and interview 5 customers through introductions. Step 3: find a partner with a license and discuss a trial. Decide on the 40,000 euros only when all three steps have a result. Step 1 alone may stop the whole plan, so it has to come first.

**Done when**: you have written one line for each of the three countries: how you are allowed to operate, who sells, how much of a quote you receive, whether you conclude to do it yourself, find a partner or stay out for now, and the date of the next check.
