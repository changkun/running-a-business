---
status: done
synopsis: "Rank what could happen by loss, by chance and by whether the company could survive it, keep the three largest risks, and write down what to do about a dominant customer, your own absence, fraud and insurance."
---
# Managing Risk {#sec-p-risk}

The aim is that the company can carry on after something bad has happened. At the end of this chapter you will have a table on one page: the three largest risks, and for each how much you would lose, how to reduce it, who is responsible, and on which day it is checked.

The principle behind it is [+@sec-uncertainty]: first see whether the company survives if the worst happens, and only then how much it loses on average.

## What you need

- The cash you have now and the floor you have set for it, from [+@sec-p-cash]
- The revenue from each customer in the past 12 months
- All insurance policies: what they cover, how much they pay at most, how much you pay yourself first
- The table of suppliers, from [+@sec-p-suppliers]
- Who can log in to the bank, who can sign contracts, who has keys and passwords

## Steps

1. **List about ten things that could happen**
2. **Estimate three things for each**: how much money is lost, the chance of it happening in a year, and whether the company could survive it
3. **First pick out those it could not survive**, then rank by loss times chance, and keep three
4. **Choose one way to deal with each**: avoid it, reduce it, pass it to someone else, or accept it
5. **Write down the person responsible and the date of the check**, and look at it once a quarter

### List them first

Use the six questions below, and write down one or two things for each:

- **Customers**: which customer would hurt most by leaving?
- **People**: who cannot be away for three months without the company coming to a standstill? Include yourself
- **Suppliers**: whose failure would affect customers the same day?
- **Money**: who could transfer money without anyone else knowing?
- **Accidents**: what could hurt someone, or destroy equipment and data?
- **Rules**: breaking which rule would mean a fine, or having to close?

Write down particular events instead of “market risk”. “The largest customer goes bankrupt within three months” can be estimated and prepared for; “the market is bad” allows neither.

### Estimate the loss

A loss has three parts: the money paid out directly, the gross margin you do not earn, and the additional money you spend until things are back to normal. For the part you do not earn, use gross margin instead of revenue, because for work that is not done you do not buy materials either.

The chance is hard to estimate accurately. A few levels are enough: almost every year, once in a few years, once in ten years, once in many years. For the loss, an approximate number is enough as well. The ranking in the next step often stays the same even if these numbers are off by a factor of two.

## A worked example

The invented equipment repair firm has eight people, including the owner.

| Item | Amount (€) |
| --- | --- |
| Revenue per year | 900,000 |
| Gross margin, at a rate of 75% | 675,000 |
| Fixed cost, 50,000 a month | 600,000 |
| Profit per year | 75,000 |
| Cash | 120,000 |

The owner sets the floor for cash at one month of fixed cost, 50,000 euros. So if a single loss is larger than 120,000 − 50,000 = 70,000 euros, the firm is in danger. This number is called the loss the firm can bear.

### From ten things to three

| What could happen | Loss (€) | Chance in a year | Average per year (€) | Above 70,000 |
| --- | --- | --- | --- | --- |
| Largest customer fails | 112,500 | 10% | 11,250 | Yes |
| Injury: a repair goes wrong and someone is hurt | 500,000 | 1% | 5,000 | Yes |
| Main technician leaves | 25,000 | 20% | 5,000 |  |
| Owner off work for three months | 91,500 | 5% | 4,575 | Yes |
| Parts run out because the supplier stops | 20,000 | 10% | 2,000 |  |
| Van damaged | 4,000 | 50% | 2,000 |  |
| Fake payment email | 60,000 | 3% | 1,800 |  |
| Ransomware, two weeks without work | 35,000 | 5% | 1,750 |  |
| Fire in the workshop | 300,000 | 0.5% | 1,500 | Yes |
| Theft by staff | 40,000 | 3% | 1,200 |  |

All the chances are the owner’s estimates. Average per year = loss × chance.

By the average per year alone, a damaged van matters more than a fire. But when the van is damaged, you pay 4,000 euros and it is over, while a single fire can close the firm. So look at the last column first: four things are larger than the loss the firm can bear.

Two of these, injury and fire, are rare and very expensive, which makes them suited to insurance. The owner checked the policies: both are covered, and the maximum amounts are enough. They still have to be checked every year but take none of this year’s effort.

That leaves the largest customer and the owner. The fake payment email is chosen as the third: it is close to the limit, and reducing it costs almost nothing.

### The three largest risks

| Risk | What to do | Loss afterwards (€) | Responsible and date of check |
| --- | --- | --- | --- |
| Largest customer fails | Shorten payment terms from 60 to 30 days, look at its accounts every quarter, arrange a standby credit line of 30,000 euros | 90,000 | Owner, every quarter |
| Owner off work for three months | Two people learn to quote, authorizations are in writing, two weeks’ trial every year | 57,750 | Owner, one trial in June |
| Fake payment email | Any change of bank account has to be confirmed by phone; above 500 euros two people approve | Close to 0 | Office, spot check every month |

After the first measure, 90,000 euros is still more than 70,000 euros, so the standby credit line is needed too. It adds 30,000 euros to the money available, and the loss the firm can bear rises to 100,000 euros for a time. The credit line has to be arranged before anything happens. Ask the bank under what circumstances it can withdraw it, and remember that what you use has to be paid back. One measure is often not enough, so work out the number after the measure as well.

```{figure}
//| figure: risk-loss-likelihood
//| label: fig-risk-loss-likelihood
//| fig-cap: "Ten things that could happen: across, the chance in a year; upward, the loss each time it happens. Look first at those above the dashed line, then at those further to the right. Invented case; the chances are estimates."
```

## The largest customer

largest customer’s share of revenue = revenue from the largest customer ÷ total revenue, calculated once a quarter. In the example it is 270,000 ÷ 900,000 = 30%.

There is no accepted standard for how high is too high. One study found that when customers are concentrated, young companies with low profits are more likely to get into financial distress ([Irvine, Park and Yıldızhan, abstract](https://ideas.repec.org/p/pra/mprapa/53886.html)). The data come from listed companies in the United States and show only the direction. So judge by your own numbers:

1. The gross margin it brings each month: 270,000 × 75% ÷ 12 = 16,875 euros
2. How many months it takes after losing it to replace it or to bring costs down: an estimated 4 months, 67,500 euros
3. How much it usually owes you: with payment terms of 60 days, 45,000 euros
4. Together 112,500 euros, compared with the 70,000 euros the firm can bear

If it only leaves, the loss is 67,500 euros. If it goes bankrupt, the money it owes that you cannot recover comes on top. Prepare for the two separately:

| Measure | Helps if it leaves | Helps if it goes bankrupt |
| --- | --- | --- |
| Three months’ notice in the contract | Yes, only about one month’s gap is left | Not necessarily |
| Shorter payment terms, or payment in advance | No | Yes |
| Every quarter, look at its accounts and at whether it pays more slowly | Yes | Yes |
| Know two or three people there | Yes | No |
| Win more other customers | Yes | Yes, but very slowly |

Work out how slow the last one is. To bring the share from 30% down to 20% while the revenue from the largest customer stays the same, the revenue from the others has to rise from 630,000 to 1,080,000 euros, 70% more. That takes several years. So take the other measures first, which can be finished in a few weeks.

Do not drive a good customer away just to lower the share. How to see whether a customer is able to pay is in [+@sec-p-reports].

## When you cannot work yourself

The greatest risk of a small company is often the owner. In the example the owner does the quoting. Three months without the owner would mean 40% less new work: 56,250 × 40% × 3 = 67,500 euros of gross margin. With another 24,000 euros for a replacement, that makes 91,500 euros in all.

First answer five questions. From tomorrow you are in the hospital for a month, without a phone:

| Question | Prepare it now |
| --- | --- |
| Who can pay wages and taxes | A second authorized person at the bank, with a limit on the amount |
| Who can sign for the company | An authorization registered under the local rules, or a second managing director |
| Who can quote and answer customers | Write down the rules for prices, and let one person practice first |
| Where are the passwords, contracts and insurance policies | The company’s password manager, plus a note of instructions with someone you trust |
| Whom to phone first | A list on one page: tax adviser, lawyer, bank, the five largest customers |

Who can represent a company under the law differs from country to country. As of December 2026, a limited liability company in Germany is represented by its managing directors ([Section 35 of the Act on Limited Liability Companies (GmbHG)](https://www.gesetze-im-internet.de/gmbhg/__35.html)). If the only managing director dies or is unable to act for a long time, there may be nobody for a while who can sign for the company. In urgent cases the court can appoint an emergency managing director on request, but this takes time and money. A person who is both sole shareholder and managing director can name someone in a written document beforehand ([explanation by the Hamburg Chamber of Commerce, in German](https://www.handelskammer-hamburg.de/recht-steuern/wirtschaftssrecht/gesellschaftsrecht/bestellung-notgeschaeftsfuehrer-6683706)). Have a local lawyer prepare it once; a few pages are enough.

Once it is written, try it out. Go away for two weeks without answering work calls, and when you are back, see which three things came to a stop. You can also begin with one week. After trying it, the owner in the example taught two people how to quote, and the estimated loss fell from 91,500 to 57,750 euros.

Ask the same five questions about every job in the company that only one person can do.

## Fraud, when the company is too small to separate duties

Large companies prevent fraud by dividing the work: approving, paying, recording and checking are done by different people, for the reasons in [+@sec-incentives]. A company of three cannot separate them completely, so it has to make up for this in other ways.

The 2026 report of the Association of Certified Fraud Examiners (ACFE) collected 2,402 cases from 143 countries and territories. In organizations with fewer than 100 people the median loss was 126,000 dollars, the highest of all sizes. 43% of the cases were found only because someone reported them, and the median time from beginning to discovery was one year. More than half of the cases had to do with missing internal controls or with someone getting around them ([report](https://www.acfe.com/en-us/-/media/files/acfe/pdfs/rttn/2026/2026-report-to-the-nations.pdf)). These are cases that the examiners worked on. They do not show how many companies it happens to, but they do show that the loss is not small when it happens to a small company.

| Company | The least you should do |
| --- | --- |
| You alone | Keep the company’s accounts apart from your private ones; an outside tax adviser checks every month; once a year, have the adviser pick ten payments and check them |
| You and one or two employees | The employee prepares payments and you approve them at the bank; every week you look at the bank statement yourself |
| Five to ten people | Paying, bookkeeping and receiving cash are divided among at least two people; whoever handles the money takes two weeks of vacation in a row every year, and someone else takes over |

Spot checks and vacation work for the same reason: someone who steals has to watch over the books all the time. When someone else does the job for two weeks, the gap often comes to light by itself. Detailed rules for payments and authority are in [+@sec-p-delegation].

One more thing: write down whom employees can tell when they notice something wrong, and guarantee that they will not be punished for it. This is the cheapest measure, and in the report it is the one that uncovered the most cases. According to the same report, only 24% of small organizations have a channel for such reports.

Trusting someone and checking their work do not contradict each other. The check protects them too: if money is missing, they can prove that it was not them.

### Fake payment emails

One of the most common kinds of fraud from outside works like this: an email that seems to come from a supplier says that its bank account has changed and asks you to send the next payment to the new one. Or a message from “the boss” asks for a payment right away, and says not to tell anyone.

In 2025 the FBI in the United States received 24,768 complaints of this kind, with reported losses of about 3.05 billion dollars, or about 123,000 dollars each on average ([annual report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf)).

There are only three rules, and they apply to the owner as well:

1. For any change to an account you pay into, call the phone number you already had and have it confirmed
2. When “pay right away” and “don’t tell anyone” come together, stop first
3. The owner never asks for a payment by email or chat. Employees may refuse, and will not be blamed for it

Voices and videos can be faked too. A call from the other side does not count as confirmation; you have to call back yourself.

## Data and systems

In the British government’s survey for 2025 to 2026, 42% of micro businesses noticed an attack or a breach within a year, and 17% were victims of cyber crime. For cyber crime other than phishing, taking businesses of all sizes together, the median cost they reported was only 250 pounds, but for the most expensive tenth it was above 5,000 pounds ([survey](https://www.gov.uk/government/statistics/cyber-security-breaches-survey-20252026/cyber-security-breaches-survey-20252026)). Most incidents are small, and a few are expensive.

The four things most useful to a small company are not expensive:

- Turn on two-step login for email, the bank and cloud services
- Back up automatically every day, with one copy at another supplier that is normally not connected to the main system
- Restore from the backup once a quarter, and see how many hours it takes
- When someone leaves, close their accounts the same day

How to divide the work and notify customers when something goes wrong is in [+@sec-p-delivery].

## Insurance

Insurance is suited to things that are rare and cost more than the company can stand. For small, common losses it is cheaper to pay yourself, because the premium also includes the insurance company’s costs and profit.

| How often it happens | Small loss | Large loss |
| --- | --- | --- |
| Common | Pay it yourself, and work differently to have fewer | Do not do it, or change it until the loss is smaller |
| Rare | Pay it yourself | Buy insurance |

The most common kinds:

| Insurance | What it covers | What to look at in particular |
| --- | --- | --- |
| Liability | Your work or product hurts someone or damages something | The maximum amount; whether it includes the work you do in fact |
| Professional liability | Mistakes in advice, design or software that cost a customer money | Whether it includes purely financial losses |
| Property and business interruption | Fire, water, theft, and the revenue lost while work stands still | For how many months of interruption it pays at most |
| Cyber | Restoring data, notifying customers, interruption of work | Which security measures it requires of you first |
| Illness or injury of the owner | Your income when you cannot work for a long time | From which day it pays |

Which insurance the law requires differs by country and industry. Ask a local insurance adviser or the chamber of commerce before you sign.

Ask three questions when you look at a policy: is the maximum enough for the worst case? How much do you pay yourself first, and can you afford it? In which cases does it not pay? Describe the work you do truthfully on the application form. If you leave something out, the insurance company may refuse to pay.

The firm in the example pays 2,500 euros a year for liability insurance. By the owner’s own estimate, the average loss per year is 5,000 euros. That the premium is lower may mean that the estimate is too high. But it should buy the insurance even if it does not pay off on average: without it, a claim for 500,000 euros would finish the firm at once.

There are things that insurance cannot do. It will not keep a customer for you, and it will not write quotes while the owner is ill.

## How to judge

| Situation | What to do |
| --- | --- |
| A single loss is larger than the firm can bear, and can be insured | Check the present policies, and raise the maximum until it is enough |
| A single loss is larger than the firm can bear, and cannot be insured | Make it one of the three, and reduce it this year |
| The loss is not large, but it happens almost every year | Change how you work, and include it in the costs |
| The loss is not large, and it happens once in a few years or less | Write it down, and accept it |
| Reducing it costs almost nothing | Do it now, wherever it ranks |

Look at three numbers once a quarter: the loss the firm can bear, the largest customer’s share of revenue, and how many of the three measures are done. When cash falls, the loss the firm can bear falls too, and things that were not dangerous become dangerous.

If the company can no longer pay what is due, this chapter is not enough. First look at the deadlines for filing in @sec-p-cash, then at [+@sec-p-exit].

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Listing forty risks | None of them is dealt with properly | At most three; write the others down |
| Ranking only by the average loss | You overlook what could close the company | First see whether the company survives it |
| Using revenue to calculate the loss | It is too high, and the ranking is wrong | Use gross margin, plus unpaid invoices and the cost of recovery |
| Insuring the phones, but having no liability insurance | Small things are covered, and the large one is not | Keep insurance for what the company cannot stand |
| Thinking that a written plan is enough | Only in an emergency do you find out that the authorization is not valid | Try it once a year |
| Not checking because you trust people | When something happens, nobody can explain it | The same rules for everyone, including the owner |
| Looking only at the beginning of the year | The largest customer quietly becomes half of your revenue | Calculate the share every quarter |

## Decision exercises

1. **The largest customer**: a company has revenue of 400,000 euros a year and a gross margin rate of 50%. The largest customer accounts for 160,000 euros, with payment terms of 45 days. It would take an estimated 6 months to replace it. The company has 70,000 euros in cash, and its floor is 30,000 euros. What is the largest customer’s share of revenue? Would the company survive if this customer went bankrupt? What do you do first?
2. **Which insurance to buy**: a company of ten people can insure its phones at 8 euros a month each. On average two are broken a year, and each repair costs 300 euros. It can also buy liability insurance for 2,500 euros a year, with a maximum of 1 million euros. The budget is enough for only one. Which do you buy?
3. **An email**: at four o’clock on a Friday afternoon, the finance department receives an email from a long-standing supplier: “We have changed banks. Please send the 18,000 euros due today to our new account, or we will have to stop deliveries on Monday.” The sender’s address looks right. What should be done?

### Answers

1. **40%, and it would not survive**. The customer brings 160,000 × 50% ÷ 12 = about 6,670 euros of gross margin a month, or about 40,000 euros in 6 months. With 45 days, it owes 160,000 × 45 ÷ 360 = 20,000 euros. Together that is about 60,000 euros, and the company can bear only 40,000 euros. First shorten the payment terms or ask for part of the money in advance, because this reduces what it owes fastest. But even with payment terms of 15 days the total is still about 46,700 euros, more than 40,000 euros, so the company also has to keep more cash or arrange a standby credit line. At the same time agree on three months’ notice, and then begin to look for other customers.
2. **Liability insurance**. Insuring the phones costs 960 euros a year and pays back only 600 euros on average, and repairing two phones does not affect the company. Liability insurance does not necessarily pay off on average either, but it protects against a loss that could finish the company in one stroke.
3. **Do not pay, phone first**. Use the number in an earlier contract to call someone you know there. Do not use the number in the email, and do not reply to it. Until it is confirmed, do not pay today; the cost of a weekend’s delay is far smaller than 18,000 euros. A correct sender’s address shows nothing, because someone may have broken into the supplier’s mailbox. If it turns out to be fraud, tell the supplier and all employees. If you have already paid, call the bank at once and ask it to recall the money, and report it to the police.

## Your own numbers

| Loss the firm can bear | Number |
| --- | --- |
| Cash |  |
| Floor for cash |  |
| Loss the firm can bear = cash − floor |  |

| What could happen | Loss | Chance in a year | Average per year | Larger than the firm can bear |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

| The three largest risks | What to do | Loss afterwards | Responsible and date of check |
| --- | --- | --- | --- |
|  |  |  |  |
|  |  |  |  |
|  |  |  |  |

| Largest customer | Number |
| --- | --- |
| Share of revenue |  |
| Gross margin per month × months to replace it |  |
| What it usually owes |  |
| Total, compared with the loss the firm can bear |  |

**Done when**: you have one page with the three largest risks, the loss that remains after the measures, the person responsible and the date of the check. You know the loss the firm can bear and the largest customer’s share of revenue. Someone can pay the wages when you are away, and has tried it once in practice.
