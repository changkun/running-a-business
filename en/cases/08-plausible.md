---
status: done
synopsis: "How a small software company without outside investors got through its slowest first year, and what it paid for this. You will be able to judge whether your own business should look for investors."
---
# Plausible Analytics {#sec-c-plausible}

Plausible Analytics is software that counts visits to websites. Nine months after it began to charge, it was receiving only about 400 dollars a month. Its founder did not look for investors. In 2025 the company’s profit after tax was about 2.05 million euros. The question of this case is: what does it take to grow only with the money that customers pay, and what is the price?

## Background and numbers

The owner of a website wants to know how many people visit and where they come from. Most use Google Analytics, which is free and can do a lot, but collects personal data about visitors. In December 2018 a programmer wrote the first line of code of Plausible, to build a simple alternative that does not track individuals. The company is registered in Estonia.

It began to charge in May 2019. This is how its monthly recurring revenue, that is, what all subscribers together pay in a month, developed according to the company’s own figures:

| Time | Monthly recurring revenue (US dollars) | What happened in that month |
| --- | --- | --- |
| May 2019 | 64 | Begins to charge |
| September 2019 | 178 | Publishes all of its source code |
| February 2020 | 403 | Makes the decision below |

The numbers are taken from the company’s [review of June 2022](https://plausible.io/blog/open-source-saas). In the 15 months before April 2020 the website had only 27,300 visitors in all ([the company’s article of October 2021](https://plausible.io/blog/bootstrapping-saas)), about 1,800 a month on average.

## The decision

It is February 2020. The founder does all the work alone and lives on savings. The options are:

- **Look for investors**: give shares for a sum of money, hire people, buy advertising
- **Look for a partner**: someone who takes care of marketing, draws no salary and gets a part of the company
- **Make it a side job**: find other work, and go on in the evenings and on weekends
- **Stop**: nine months have brought it only to 403 dollars a month; use the time for something else

What was already known: the product worked, and some people paid for it; the largest competitor was free; marketing consisted mainly of writing online about how the product was being developed.

What was not known: whether more people would come if the product were presented in another way, and whether the savings would last until revenue could pay a salary.

First write down your own choice, then read on.

## Principles used

- @sec-competition: whether you can still make money when your competitor is free and strong, see [+@sec-competition]
- @sec-unit: how much you can spend at most to find a customer, see [+@sec-unit]
- @sec-capital: what the money of investors costs, see [+@sec-capital]

## Analysis

### At this pace it takes twenty years

It took nine months to get from 64 to 403 dollars, an average rise of 38 dollars a month. At this pace it would take about another 255 months, or 21 years, to reach 10,000 dollars a month (this book’s arithmetic). So carrying on as before is not an option, and one thing has to change.

### What holds it back

First find out which step is stuck.

- **Product**: some people were willing to pay after trying it, so it is useful to some
- **People who know about it**: only 27,300 visitors in 15 months, the most obvious gap
- **Money**: the software is written and the servers are cheap. Money does not bring visitors by itself; first you have to see how it would be spent

So the question is which way of working lets more of the right people know about it.

### The price is low and does not allow much advertising

Customers of this kind pay very little. The number of customers in 2020 was not published, so the estimate below uses numbers from 2022 and 2025; the founder could have used their own at the time. In June 2022 there were more than 7,000 paying customers, who paid about 12 dollars a month on average (83,637 ÷ 7,000, this book’s arithmetic). The company has not published its churn or its cost of a new customer. The table below works out with assumptions how much a customer is worth at most: monthly revenue of 12 dollars, a gross margin rate of 76%, and so a monthly gross margin of about 9.1 dollars. The gross margin rate comes from the later annual reports; in 2025, services bought directly for sale were 24% of revenue.

| Assumed monthly churn | Customer lifetime value (US dollars) |
| --- | --- |
| 2% | 456 |
| 3% | 304 |
| 5% | 182 |
| 8% | 114 |

If a new customer cost 100 dollars, it would take 11 months to get the money back, not counting churn. For a company with almost no cash, whose founder lives on savings, this is too slow. Advertising would have to be very cheap to pay off, and in a market with a free product there is no reason to assume that it would be.

Writing articles is different. It takes a lot of time and almost no cash, and once written, an article goes on bringing visitors. The price is that the effect is hard to predict, and that someone is needed who can write. This founder was a programmer, and a person who could write was exactly what was missing.

### How to charge when the competitor is free

By the method of [+@sec-value], customers compare whether they are better off after changing. If only features and price are compared, a new company has no chance. But some owners of websites care about other things: they do not want to hand their visitors’ data to an advertising company, do not want to show a consent window on their pages, and cannot make sense of complicated reports. For them, the free product has a different price.

People like this are only a small part of the market. A small company does not need the whole market. It needs only a few thousand such customers.

### What the money of investors costs

Investors give money, receive shares, and later take the same share of the profit. More important, they expect the company to grow large quickly, so that they can get back more money when it is sold or goes public. Once a company has taken the money, it is hard for it to choose to go slowly.

So whether to look for investors depends on the nature of the business:

| Question | If the answer is yes | This company |
| --- | --- | --- |
| Can the product not be made without a large sum? | Outside money is needed | No, the product exists |
| Will the first company to grow large take almost the whole market? | Speed is very important | No, more users do not make the product more useful to others |
| Does each customer pay back quickly what they cost, with only the money to expand missing? | The money has a clear use | Not known yet |

None of the three questions was answered with yes. **With the information of the time, a partner responsible for marketing fits best**. This fills the most obvious gap directly and needs no cash. The price is a part of the company, and that both people have no income, so they should agree in advance at which level of savings they will stop. How to divide the shares, and what happens when someone leaves, is in [+@sec-p-partners].

## The result

The founder read an article about how to do without Google’s products and wrote to its author, who joined on March 16, 2020 and became the second founder. In the list of shareholders in the business register today, the two sides hold 51% and 49% ([Estonian business register](https://ariregister.rik.ee/eng/company/14709274)).

### One article and the growth that followed

The first step was to explain the product anew: a simple, lightweight alternative to Google Analytics that protects privacy. On April 8, 2020 the company published an article on why one should not use Google Analytics on a website. The first week after it brought 166 new trials, more than the four months before together (the company’s article of October 2021).

| Time | Monthly recurring revenue (US dollars) | What happened in that month |
| --- | --- | --- |
| May 2020 | 1,055 | 30-day trials end, and people who came in April begin to pay |
| September 2020 | 5,035 | The two founders draw a salary for the first time, less than they could earn elsewhere |
| January 2021 | 11,303 | Revenue can cover the costs |
| October 2021 | 42,624 | Two founders and one part-time employee |
| June 2022 | 83,637 | Equal to about 1 million dollars a year |

From the first charge to 1 million dollars a year took 37 months, and the first nine of them brought it only to 403 dollars. The company has not paid for advertising ([about the company](https://plausible.io/about)).

```{figure}
//| figure: plausible-planner
//| label: fig-plausible-planner
//| fig-cap: "Monthly recurring revenue as published by the company, for the months in the two tables of this chapter. Gray months are outside the period. The growth after the article has other reasons too; see the table of evidence below."
```

The company says that in early 2021 its lowest price was 6 dollars a month, while the closest comparable products began at about 30 dollars ([article of January 2021](https://plausible.io/blog/growing-saas-mrr)).

### Without investors, who paid

“Growing only with customers’ money” is not quite accurate. For some months the two founders had no salary and lived on their savings, which fell by more than 50,000 dollars in all (the company’s article of October 2021). This was the money they invested; it just did not come from investors.

The company also admits other costs: at times it grew more slowly than competitors with investors, it connects with fewer other programs, and it cannot offer a version that is free for good ([the company’s article of January 2026](https://plausible.io/blog/customers-not-investors)).

### The second decision: others can take the code

When the company published its code in 2019, it used the very permissive MIT license, under which anyone may use the code to make a commercial product of their own. In October 2020 the company found that at least one business was using parts of the code and selling them as a competing product without publishing its changes; large companies also wanted simply to resell it ([the company’s explanation at the time](https://plausible.io/blog/open-source-licenses)).

If others can make the same product at a very low cost, the profit cannot be protected. The company changed to the AGPL license, which requires those who offer a changed version over a network to publish their code too. More than three years later it considered that this was not enough. It registered a trademark, gave the version that people install themselves another name, and kept several features for paying customers only ([explanation of February 2024](https://plausible.io/blog/community-edition)).

So it is not the code that protects this company. The protection one can see consists of the brand, its reputation, customers’ trust in the promise of privacy, and the convenience of having the company run the software. None of these can keep others out completely.

### Where the profit went

These are the annual reports in the business register, in euros, with no audit report attached:

| Year | Revenue (€) | Profit after tax (€) | Profit ÷ revenue |
| --- | --- | --- | --- |
| 2022 | 1,059,188 | 443,076 | 42% |
| 2023 | 1,832,746 | 491,963 | 27% |
| 2024 | 3,560,313 | 1,775,243 | 50% |
| 2025 | 4,332,427 | 2,052,168 | 47% |

In 2025 the company paid its shareholders about 1.95 million euros, 95% of that year’s profit (calculated from the change in equity in the [annual report for 2025](https://ariregister.rik.ee/eng/company/14709274/file/9014465304)). It did not keep the profit to expand faster.

If it had given up 20% of its shares for an investment in 2020, about 390,000 euros of the 2025 dividend would have gone to the investor, and the same would hold for every dividend after that. This is this book’s assumption, and it leaves out the faster growth that an investment might have brought. So it shows only the size of the price. It does not show which option is better.

In December 2026 the company’s website said that the team had 11 people and that there were more than 23,000 paying customers.

### Which reasons are backed by evidence

| Judgment | Based on | How reliable |
| --- | --- | --- |
| The article of April 2020 brought a group of customers | Number of trials after it appeared, and revenue in May | There is evidence, from the company’s own statistics |
| Explaining the product anew, writing articles and word of mouth drove growth | The company’s own explanation | Fairly strong, but nothing to compare it with |
| Google’s decision brought customers | In March 2022 Google announced the end of the old version of its product; monthly revenue rose by 8,247 dollars that month, the largest rise until then | The timing fits; the company could not control it |
| Publishing the code brought customers | The company believes that it increased trust | Conjecture, no numbers |
| Doing without investors made the profit higher | Nothing to compare it with | Conjecture |

## What does not carry over

- **The two founders had savings, and also the skills that were needed**. One can write software, the other can write articles. If one of these is missing, someone has to be hired
- **Software has a low variable cost**. In 2025 operating profit was 61% of revenue. A business that has to buy equipment, hold stock or apply for permits can hardly save up the money for expansion out of its profit
- **The timing was favorable**. Europe’s privacy rules and the criticism of Google made the product easy to explain
- **Only successful companies write reviews**. Companies that did the same and closed down usually left no articles. This case shows that the way can work. It does not show how likely it is to work

## Questions

First calculate and write down your own decision, then look at the answers.

1. **Is it possible without an investor**: an invented software company has 40 customers, each with a gross margin of 45 euros a month. Its fixed cost is 9,000 euros a month, 4,000 euros of which are the owner’s salary. It has 60,000 euros in cash and wins 6 new customers a month; leave churn out for now. Will it reach break-even like this? And if the owner draws no salary for a while?
2. **The most you can pay for advertising**: your product costs 20 euros a month, the variable cost is 5 euros, and monthly churn is 4%. Someone offers you advertising that brings one customer for 250 euros on average. Do you buy it? The company’s cash lasts only six months.
3. **Whether to look for investors**: which of these three businesses is best suited to investors? (a) a company that builds websites for local clinics; (b) a new drug that first needs five years of trials; (c) a software company that gets back what each customer cost in 4 months but has no money to expand.
4. **Open or secret**: after you publish all the code of your software, a large company takes it and sells it under another name. Can this be solved just by changing the license? What else has to be done?

### Answers

1. **With the salary it does not get there, without it it can**. Breaking even takes 9,000 ÷ 45 = 200 customers. At 6 more a month this takes 27 months, but the cash runs out in month 11, when there are only 106 customers. Without the salary, the fixed cost falls to 5,000 euros and 112 customers are enough to break even. This is reached in month 12, with a lowest cash balance of about 42,600 euros. During these 12 months the owner has to live on savings, and the 48,000 euros not drawn are the additional investment. You also have to calculate again with real churn, and the result will be worse.
2. **No**. The monthly gross margin is 15 euros and the lifetime value 15 ÷ 4% = 375 euros, more than 250 euros, so it looks profitable. But even without churn it takes 250 ÷ 15 = 16.7 months to get the money back, much longer than the six months the cash lasts. First try channels that cost no cash, or charge annual fees so that customers pay ahead.
3. **The second needs it most, the third can consider it, and the first is not suited**. A new drug has no revenue until the trials are done and cannot be made with customers’ money. The third already knows how soon every amount it spends comes back, so the money has a clear use, but it can also compare this with a loan first. In the first, customers’ payments are enough to run the business, growth is limited by the number of people, and the size that investors want can hardly be reached.
4. **No**. A license can require the other company to publish its changes, but it cannot forbid competition, and it costs money to enforce. You also have to register a trademark, so that customers can tell which company is the original one, see [+@sec-p-form]; think through which features to keep for paying customers only; and put your effort into what others find hard to copy, such as service, trust and knowing your customers.
