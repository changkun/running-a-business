---
status: done
synopsis: "There are not enough customers at home, and the owner has to choose between Germany and Sweden: count the firms, compare rules, prices and budgets, then decide with one test that has a limit."
---
# The Same Software Enters Germany and Sweden {#sec-c-germany-sweden}

The invented document software of [+@sec-c-documents] has been through two groups of paid trials and now has a full version and 18 regular customers. But there are not enough accounting firms at home, and the owner has to decide whether the next country is Germany or Sweden.

The company, its customers and its business numbers are all invented. The rules and statistics of the two countries are real, as of December 2026.

## Background and numbers

### The result of the trials

The company is based in a third EU country. The trial customers are all there, and it is called the home country below. Reminders are what accounting firms send to their clients to get invoices and receipts from them.

[+@sec-c-documents] ends when the trials at the first four firms begin. A trial lasted 6 weeks, and the standard for success was a fall in the time spent on reminders to less than 6 hours a month. The rule the owner had written down beforehand was to develop the full version only if at least 3 firms met the standard and turned into contracts at 100 euros a month. Only 2 firms met it, so the full version was not developed.

The owner changed the steps for preparing the list of possible customers, sold a second group of six trials, and wrote down a new rule beforehand: develop only if at least 4 firms met the standard and became regular customers. This time it was passed:

| Trials | Firms | Met the standard | Became regular customers | Saved per month on average |
| --- | --- | --- | --- | --- |
| First group | 4 | 2 | 2 | 5.5 hours |
| Second group | 6 | 5 | 4 | 6 hours |

The six firms of the second group saved 8, 7, 7, 6, 6 and 2 hours, 6 hours on average, less than the 8 hours the owner had once hoped for. All calculations below use 6 hours, because the second group used the present way of working.

In the second group 5 of 6 firms met the standard, and the 95% confidence interval for the true share is about 36% to 99.6%. This result is only enough to support the next step. It must not be read as saying that five sixths of all firms will be satisfied. The preparation differed between the two groups, so they cannot be put together to calculate a share either.

Six regular customers came from the trials. Of the four firms A, B, E and F, which were among the first to be interviewed, B and F signed a contract after seeing the results of the trials and the full version; A and E did not.

### The company now

The full version took three months to build and was then sold for three months. The company now has 18 customers in all.

| Item | Number |
| --- | --- |
| Price and gross margin per customer | 100 euros a month, gross margin 70 euros |
| Fixed cost | 6,000 euros a month, of which 4,500 euros are the owner’s salary |
| Monthly loss | 6,000 − 18 × 70 = 4,740 euros |
| Cash | 60,000 euros, enough for about 12 months at the present loss |
| Cost of a new customer (customer acquisition cost) | 17 hours × 50 euros = 850 euros |
| Monthly churn | Not enough data yet; 5% is borrowed |

Gross margin is the price minus the extra spending for serving one more customer. From industry directories, the owner counted about 600 accounting firms of the right size at home.

## The decision

Is the home country enough? Without churn, breaking even takes 6,000 ÷ 70 = 86 customers. With churn, each customer has to carry 5% × 850 = 42.5 euros a month to replace those who leave. Only 27.5 euros are left, and breaking even takes 219 customers, 37% of the 600 firms. If only 70% of the firms have the problem with reminders, it is more than half of 420. For a new piece of software, this share is too high.

A higher price would lower this number. If every customer paid 120 euros a month, 47.5 euros would be left from each, and breaking even would take 127 customers, 21% of the 600 firms, which is still not low. A higher price has to be tested on new customers first, and it does not conflict with entering a new country. The calculations below still use 100 euros at home.

The owner has four options:

- **Stay at home only**: raise the price and go on looking for customers
- **Germany first**
- **Sweden first**
- **Both at the same time**

## Principles used

- @sec-value: whether the customer’s loss, the alternative and the ceiling of the price change in another country, see [+@sec-value]
- @sec-competition: how competitors react and what is hard to copy, see [+@sec-competition]. The software’s checking rules depend on local accounting habits. Others who enter a country have to build them again for each one, and so do you

The steps for choosing a country are in [+@sec-t-markets], the general comparison of the two countries is in [+@sec-t-europe], and the steps for transferring a practice are in [+@sec-t-method].

## Analysis

This section uses only what was known when the decision was made.

### How many accounting firms there are

Eurostat publishes the number of companies in accounting, bookkeeping, auditing and tax consulting by the number of persons working in them. For 2024 ([Eurostat](https://ec.europa.eu/eurostat/databrowser/view/sbs_sc_ovw/default/table?lang=en), industry code M69.2):

| Persons working, including the owner | Germany | Sweden |
| --- | --- | --- |
| 0 to 1 | About 15,500 | About 18,800 |
| 2 to 9 | About 29,400 | About 4,300 |
| 10 to 19 | About 6,700 | About 270 |
| All | About 55,600 | About 23,600 |

The target customers are firms with 5 to 15 people, a group the statistics do not have. The two middle rows add up to about 36,100 firms in Germany and about 4,600 in Sweden. Both can only be taken as upper limits, because they include small firms of 2 to 4 people and companies that only do audits. The German numbers vary by about 10% from year to year.

By the totals alone, Germany has about 2.4 times as many as Sweden. By the two rows of the target size, it has about 8 times as many. In almost 80% of the Swedish companies at most one person works, and they are unlikely to buy software that helps a team with reminders.

### Rules, invoices and language

| Condition | Germany | Sweden | Effect on this software |
| --- | --- | --- | --- |
| First contact | A sales email needs express prior consent, also for businesses ([Act against Unfair Competition (UWG), Section 7](https://www.gesetze-im-internet.de/uwg_2004/__7.html)) | No consent needed for emails to companies, but every one must offer a way to opt out; private persons have to consent ([Marketing Act (marknadsföringslag), Sections 19 and 20](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/marknadsforingslag-2008486_sfs-2008-486/)) | Germany relies on introductions and events, with more time spent per customer |
| Electronic invoices | Between domestic businesses, receiving them must be possible from 2025, and issuing them is phased in from 2027 ([Federal Ministry of Finance](https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html)) | Not yet decided whether they become compulsory; a government inquiry has to be finished by November 30, 2027 ([Swedish Tax Agency](https://www.skatteverket.se/foretag/internationellt/transaktionsbaseradrapporteringochefakturering.4.386bd4b919276cc86c42b3f.html)) | The German version is expected to have to read electronic invoices |
| Confidentiality of client data | When tax advisers give an outside company access to clients’ secrets, the contract has to state the duty of confidentiality and the criminal consequences of a breach; if the service is provided abroad, protection there has to be comparable ([Tax Advisers Act (StBerG), Section 62a](https://www.gesetze-im-internet.de/stberg/__62a.html)) | No similar provision was found; ask a lawyer | Germany needs a separate confidentiality clause |
| Keeping documents | Accounting documents 8 years, digital copies allowed ([Fiscal Code (AO), Section 147](https://www.gesetze-im-internet.de/ao_1977/__147.html)) | Until the 7th year after the calendar year in which the fiscal year ended; if electronic records are kept in another EU country, the company has to report the place to the tax agency and be able to access and print them at once ([Accounting Act (bokföringslag), Chapter 7](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/)) | The contract has to say clearly whether the software only collects documents or also keeps them |
| Payment | In default 30 days after the due date and receipt of the invoice ([Civil Code (BGB), Section 286](https://www.gesetze-im-internet.de/bgb/__286.html)); bank transfer and direct debit have to be supported | Interest runs from 30 days after payment is demanded; in one survey, the gap between agreed and actual payment was the largest of 25 countries ([Intrum](https://www.intrum.com/insights/publications/epr-2026/), a debt collector) | In both countries, propose a year in advance first |
| Currency | Euro | Krona | Exchange risk in Sweden |

This case found no law in either country that requires software contracts between businesses to be in the national language. But the software’s reminders are read by the clients of the accounting firms, and this part has to be in the local language in both countries. Which language to use for contracts and support is left for the interviews to answer.

Electronic invoices have another side. Once suppliers’ invoices go directly into the system, there may be fewer documents to send reminders for. For which documents German firms will still have to remind their clients has to be found out before anything is developed.

The share of companies using cloud services is higher in Sweden: 72.0% of companies with 10 or more employees in 2025, against 53.9% in Germany ([Eurostat](https://ec.europa.eu/eurostat/databrowser/view/isoc_cicce_usen2/default/table)). This can mean two things: customers accept new software more easily, or documents may already be handed in through an online system. In the earlier interviews, none of the three firms that used an online system had a problem with reminders.

### How high the price can be

The ceiling comes from the time saved, minus the cost of changing over. The average labor cost per hour is 45.0 euros in Germany and 43.1 euros in Sweden ([Eurostat](https://ec.europa.eu/eurostat/databrowser/view/lc_lci_lev/default/table), 2025, companies with 10 or more employees, all industries), more than the 35 euros of the customers at home. Suppose that 6 hours a month are saved here too, and that the cost of changing over is 10 hours, spread over 12 months:

| Per month (€) | Home | Germany | Sweden |
| --- | --- | --- | --- |
| Value of 6 hours saved | 210.0 | 270.0 | 258.6 |
| Minus the cost of changing over | −29.2 | −37.5 | −35.9 |
| Ceiling | 180.8 | 232.5 | 222.7 |
| Ceiling when the customer is only half confident | 75.8 | 97.5 | 93.4 |

With trial results as proof, the price can be above 100 euros in both countries. Without proof, even 100 euros is too much. So in a new country, too, paid trials have to be sold first.

### How many customers each country needs

The owner estimates a variable cost of 35 euros a month per customer in a new country, 5 euros more than at home. In Sweden, winning a customer is still counted at 17 hours. In Germany the company cannot simply write to firms, and the estimate is 28 hours, or 1,400 euros. Local advisers and tools cost extra each month: 900 euros in Sweden, 1,500 euros in Germany.

| Situation (€) | Gross margin per customer | Left after replacing churn | Customers needed to cover local costs | Customers needed for the whole company to break even |
| --- | --- | --- | --- | --- |
| Sweden, 120 euros a month | 85 | 42.5 | 22 | 151 |
| Germany, 120 euros a month | 85 | 15.0 | 100 | 467 |
| Germany, 150 euros a month | 115 | 45.0 | 34 | 156 |

The last column assumes that the home country stays at 18 customers and that the new country has to bring the company to break-even. The 151 for Sweden are 3.3% of the upper limit of 4,600 firms, and the 156 for Germany are 0.4% of 36,100.

The table shows three things. Sweden is small but large enough, though a third country will be needed soon after. Germany is almost impossible at 120 euros and takes a price of about 150 euros. And the result for Germany is very sensitive to the estimate of “28 hours”, which has nothing to support it at present.

### Comparing the four options

| Option | Most that can be spent | Advantage | Main risk |
| --- | --- | --- | --- |
| Stay at home only, raise the price | Almost nothing | Simple | Of the 600 firms, more than a third have to be won at 100 euros, and a fifth at 120 euros |
| Germany first | 6,000 euros and 230 hours | Many customers | 230 hours are almost half of the owner’s time in three months, and 120 of them go first into developing a feature that reads electronic invoices |
| Sweden first | 4,000 euros and 60 hours | Contact is possible at once, with an answer in about three months | Few firms, which may already have an online system |
| Both at the same time | The two added together, 10,000 euros and 290 hours | Looks faster | Not enough time, so neither gets finished |

There is one more condition. The product depends on local accounting habits, so it takes someone who knows the country. A former colleague of the owner works at an accounting firm in Stockholm and is willing to give advice for an hourly fee. In Germany, customer B has a partner firm that can help to arrange a few interviews, but nobody can help over a longer time.

## The decision taken

Enter Sweden first with a test that has a limit, and at the same time only hold interviews in Germany, without developing or selling anything. The reasons: the test in Sweden is cheap and the answer comes quickly; the development that Germany needs should wait until the interviews show that it is worth doing.

### Which practices have to change

| Item | At home | Sweden, change now | Germany, change after the interviews |
| --- | --- | --- | --- |
| Product | Reminders and checks use the language and the kinds of documents of the home country | Reminders in Swedish; the adviser adapts the checklist to local habits | Also read electronic invoices; reminders in German |
| Sales | Contacts from directories, by email or phone | Write to companies directly, a way to opt out in every email, no emails to one-person firms | Rely on introductions and events, get consent first |
| Contract | Terms of the home country | Have a Swedish lawyer check the limit of liability, confidentiality and where documents are kept | State the exceptions required by law in the limit of liability, add a confidentiality clause |
| Price | 100 euros a month | 1,350 kronor a month; 3,400 kronor for a trial | 150 euros a month, tested in the interviews first |
| Getting paid | Monthly | For regular contracts, propose a year in advance first | The same, with bank transfer and direct debit |

At the exchange rate of 11.238 on December 24, 2026 ([European Central Bank](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml)), 1,350 kronor are about 120 euros. Sweden might accept 150 euros, but what this round has to test is whether anyone buys. It does not test a higher price at the same time.

If the limit of liability in Germany does not state exceptions such as intent, gross negligence and personal injury, the whole clause may be void; the reasons are in [+@sec-t-europe-contract]. In both countries, have a local lawyer look at the contract and the data agreement once before signing.

### Budget and standard for stopping

| Test in Sweden | € |
| --- | --- |
| Local adviser, 20 hours × 60 euros | 1,200 |
| Lawyer checks contract and data agreement | 800 |
| Translation of reminders and help pages | 600 |
| One trip | 700 |
| Reserve | 700 |
| Limit in cash | 4,000 |

In addition, at most 60 hours are used. The interviews in Germany get a separate 500 euros and 12 hours.

These are the rules the owner wrote down:

1. Contact 60 Swedish firms with 5 to 15 people. Look at each firm’s website first, and remove those that already state that they collect documents through an online system
2. Stop on March 31, 2027, or when 60 hours or 4,000 euros are used up, whichever comes first
3. Go on investing in Sweden only if at least 3 firms pay for a trial. With fewer than 3, finish the trials already sold and stop looking for new customers
4. Hold 5 interviews in Germany, and write a budget for Germany only if at least 4 firms had the problem in the past month

At the rates of the first round at home, 60 contacts would bring only 2 trials. The owner requires 3, because firms with an online system have already been removed from this list, and it should be more accurate than the one at home. If only 2 come of it, then either the list has not become more accurate, or the problem is less common in Sweden.

## The result

The results below are invented too.

### Sweden: the standard was not met

| Stage | First round at home | Sweden |
| --- | --- | --- |
| Contacted | 120 | 60 |
| Interviewed | 24 | 15 |
| Had the problem recently | 18 | 5 |
| Quoted | 8 | 3 |
| Paid for a trial | 4 | 2 |

Of the 60 firms, 15 agreed to an interview, 25%, not very different from the 20% at home, so the way of making contact works. The trouble came at the next step: 10 of the 15 firms had no problem with reminders. Their clients take photos with their phones and send them straight into the accounting software. The websites alone had not shown this.

In all, 48 hours were used: 10 for contacts, 15 for interviews, 9 for quotes, and 14 for changing the checklist together with the adviser. 3,300 euros of cash were spent, and about 600 euros of trial fees came in. The time, at 50 euros an hour, is 2,400 euros. After the trial fees, the total cost was 5,100 euros.

Following the rule, the owner stopped all new selling in Sweden and finished the two trials. The temptation to contact another 30 firms was strong. At the same rates, 30 firms would bring about 1 more, which would make 3. But by then 90 firms would have been contacted, and the standard would have become a different, lower one. Besides, the problem was not the number of contacts. It was that most firms already had another way of doing this.

How much can this result show? 5 of 15 firms had the problem, and the 95% confidence interval for the true share is about 12% to 62%. It cannot prove that there is no market in Sweden. It only shows that with the present product and list, going on investing is not worthwhile.

### Germany: worth writing a budget for

Customer B’s partner firm arranged the 5 interviews. 4 firms had had the problem in the past month, which meets the standard. The 95% confidence interval for the true share is about 28% to 99%, and all five firms came through the same person, so this is only enough to support a budget with a limit. They also said three things:

- Suppliers’ electronic invoices already come in directly; what still needs reminders is mainly receipts, and payments in the bank statement without an explanation
- All 4 asked first how confidentiality and the data agreement are worded
- All would like a contract in German and are willing to read a product description in English

The first point changed the development plan. The plan had been to spend 120 hours on reading electronic invoices first. Now it is known that receipts are the most urgent, and this feature can wait.

The owner wrote a new budget for Germany: until June 30, 2027, at most 6,000 euros and 110 hours; first sell paid trials at 300 euros each with the present version, with the checking still completed by hand; develop the feature that reads electronic invoices only after 3 have been sold; stop if more than 40 hours are spent per customer.

```{figure}
//| figure: two-folders
//| label: fig-two-folders
//| fig-cap: "What was tried in the two countries, and the standard written beforehand. The rules on sales emails are real; the results of contacts, interviews and trials are fictional."
```

### Is there still enough cash?

By the end of March 2027, the number of customers at home had grown to 24, and the operating loss over the three months was about 13,600 euros. Minus the 3,300 euros for Sweden and 400 euros for the interviews in Germany, plus the 600 euros of trial fees, about 43,300 euros of cash are left.

If the budget for Germany is used up entirely and the home country goes on growing slowly, about 24,800 euros of cash will be left three months later, about four months of fixed cost. The owner adds one more rule: when cash is down to 24,000 euros, stop with all new countries, and first let the home country and the existing customers pay the fixed cost.

### A good decision and a good result are two things

Sweden did not succeed, and going to Sweden first was still a reasonable decision. For 5,100 euros it brought a clear answer. The interviews held in Germany at the same time showed that reading electronic invoices does not have to be developed first. If the company had entered Germany right away, these 120 hours would have gone first into the feature that was least urgent at the time.

One thing could have been done better: before writing any emails, spend two hours asking the former colleague, “How do your clients hand in their documents?” This question might have removed many firms from the list on the first day.

## What does not carry over

- The trials, the funnel, the cash and the answers of customers in both countries are all invented and cannot be taken as the real situation of the accounting industry in Germany or Sweden
- The numbers of firms are real statistics, but they have no group of 5 to 15 people and are not separated by type of work
- “Sweden first, then Germany” comes from the conditions of this owner: a small product, little time, someone to help in Sweden. A company with a German partner should perhaps do the opposite
- For a product that does not depend on local rules, entering the two countries costs much less
- Rules such as those on electronic invoices are changing and have to be looked up again from 2027 on

## Questions

First calculate and write down your own decision, then look at the answers.

1. **Price**: suppose the price in Sweden is 150 euros a month as well, with a variable cost of 35 euros, a cost of a new customer that is still 850 euros, and monthly churn of 5%. How many customers does it take to cover the local costs of 900 euros a month? How many for the whole company to break even? Why did the owner not set this price in the first round?
2. **Standard for stopping**: the 60th firm in Sweden has been contacted. There are 2 trials, and a third firm says, “We’ll decide next month.” Should the owner go on?
3. **Time in Germany**: a customer in Germany actually takes 18 hours, or 40 hours. At 150 euros a month, how many customers does each case take for the whole company to break even? What does this show?
4. **Exchange rate**: the contract in Sweden says 1,350 kronor a month. The krona falls from 11.238 to 12.0 per euro. By what percentage does the gross margin per customer fall? Should the quote be changed to euros?
5. **A different owner**: another owner has a German tax adviser as a partner, who brings 10 firms that are willing to try the software. Which country should come first?

### Answers

1. **13; 89**. The gross margin is 115 euros; minus 42.5 euros for replacing those who leave, 72.5 euros are left. 900 ÷ 72.5 = 12.4. For the whole company, what remains to be paid is 6,000 + 900 − 18 × 27.5 = 6,405 euros, divided by 72.5 this is 88.3. A higher price is clearly better. It was not set in the first round so that only one thing would be tested. Then, if nobody buys, you can tell whether the price is too high or the problem does not exist. Once the test is passed, the next thing to test is the price.
2. **By the rule, stop looking for new customers, but it is fine to wait for the third firm’s answer**. “We’ll decide next month” does not count as a payment. Waiting costs nothing and does not break the limit; contacting a new list costs money and does. If the firm pays before the closing date, the standard is met and the budget for the next round can be written. If it pays only after the date, the owner can do the trial, but does not start selling in Sweden again without writing down a new reason and a new limit.
3. **101 and 467**. 18 hours are 900 euros and leave 70 euros per customer; 40 hours are 2,000 euros and leave only 15 euros. The time to win a customer a little more than doubles, and the number of customers needed becomes more than four times as high. So the most important number in the test in Germany is how many hours each customer takes, and this is where the rule of stopping above 40 hours comes from.
4. **About 9%; no change needed now**. 120.1 euros become 112.5 euros, 7.6 euros less, which is 9% of the gross margin of 85.1 euros. Costs are in euros and revenue is in kronor, so the entire change in the exchange rate falls on the gross margin. With few customers the effect is small, and a quote in the local currency makes it easier to close the deal. With more customers, the contract can provide for an adjustment to the exchange rate once a year, or for a year paid in advance, which shortens the time kronor are held.
5. **Germany**. The two hardest things, someone who knows the local rules and the first customers, are already there. The same order still applies: sell paid trials first, then develop the local features, and write down the limit beforehand. That 10 firms are willing to try does not mean that 10 firms will pay. Only payment can test that.
