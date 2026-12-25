---
status: done
synopsis: "Supervisory board, auditor and supervisory authority all checked Wirecard. Why did none of them find that a deposit did not exist? You will be able to design checks for your own company."
---
# Wirecard {#sec-c-wirecard}

Wirecard was a German payment company. In June 2020 it admitted that 1.9 billion euros of bank deposits on its books probably did not exist, and three days later it filed for insolvency. Before that, its auditor had approved its accounts for many years in a row. The question of this case is: with several layers of checks in place at the same time, why did none of them work?

The criminal trial is not over. As of December 24, 2026, the judgment of the first court is expected in January 2027, and the defendants are presumed innocent until a judgment is final. The text below states for every conclusion which institution reached it.

## Background and numbers

The company had its head office near Munich. Its business was to process card payments for merchants and charge fees for this. In 2018 it entered the DAX, the most important German share index. These are the numbers it published itself, in millions of euros:

| Year | Revenue | Net profit after tax | Total assets at year end |
| --- | --- | --- | --- |
| 2014 | 601 | 108 | 1,995 |
| 2015 | 771 | 143 | 2,935 |
| 2016 | 1,028 | 267 | 3,482 |
| 2017 | 1,489 | 256 | 4,533 |
| 2018 | 2,016 | 347 | 5,855 |

The numbers are taken from page 37 of the [review report of November 2020](https://www.esma.europa.eu/sites/default/files/library/esma42-111-5349_fast_track_peer_review_report_-_wirecard.pdf) by ESMA, the European securities supervisory authority; those for 2017 are the ones the company later adjusted. Later investigations showed that they cannot be relied on. They are given here because this is what people saw at the time.

```{figure}
//| src: images/wirecard.webp
//| label: fig-wirecard-photo
//| fig-cap: "The headquarters of Wirecard in Aschheim near Munich, in February 2019. Sixteen months later the company admitted that 1.9 billion euros of deposits probably did not exist. Photograph: Kaethe17, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [original](https://commons.wikimedia.org/wiki/File:Wirecard-aschheim-2019.jpg), scaled down."
//| alt: "A four-story office building with the wirecard sign on its front."
```

### Where the fees were kept

In countries where it had no license, the company said, local partners processed the payments. According to the company, the money moved like this:

1. Wirecard introduces customers to the partner, and the customers pay fees
2. The fees belong to Wirecard and are recorded as its revenue; the part paid to the partner is recorded as a cost
3. Wirecard promises to compensate the partner for possible losses. So the fees are not paid to Wirecard at first, but go into an account held by a trustee as security
4. The balance of this account is recorded as Wirecard’s cash

An account in which a third person holds money for someone is called a trust account. Earlier, these fees had been recorded as receivables, that is, as money the partners owed. The receivables kept growing, and from 2015 on newspapers questioned them. After the change to trust accounts, the same money appeared in the accounts as cash ([report of the committee of inquiry of the German Bundestag, June 2021](https://dserver.bundestag.de/btd/19/309/1930900.pdf), pages 1603 and 1607 to 1609).

## The decision

It is late October 2019, and the supervisory board has to decide. A German stock corporation has two boards: the management board runs the business, and the supervisory board appoints and supervises the management board. On October 15 the Financial Times published a new report, and the supervisory board has to decide how to respond.

### What was known at the time

| Information | Content |
| --- | --- |
| The newspaper’s investigation | Internal documents listed 34 customers of a partner in Dubai. The reporters found that 8 of them had already closed when their business was recorded in the books, and another 15 said they had never heard of this partner |
| Dependence on a few partners | A report in April of the same year said that in 2016 three partners had brought more than half of revenue and 95% of profit (before interest, tax and depreciation) |
| The company’s response | It denied the accusations |
| Audit opinion | The auditor EY had issued an unqualified opinion every year, most recently in April 2019 |
| Supervisory authority | In February 2019 the financial supervisory authority BaFin had forbidden new short selling of this share, that is, bets on a falling price, for two months |

The newspaper’s findings are on pages 40, 42 and 43 of the ESMA report. The parliamentary committee says that the October report also questioned whether the trust accounts existed (page 1618 of its report); ESMA’s timeline lists this question in December.

### Four options

- **Trust the audit opinion**: deny the report in public and investigate no further
- **Ask the management board to explain**: let the managers find out themselves and then report to the supervisory board
- **Order an outside investigation**: the supervisory board chooses who does it, and the result goes directly to the supervisory board
- **Check one thing first**: ask the banks where the accounts are held to confirm the balance of the trust accounts directly to the supervisory board

### What was not known at the time

Whether the money was in the trust accounts, whether the confirmations could be relied on, and how much of the partners’ business was real.

First write down your own choice, then read on.

## Principles used

- @sec-accounting: how revenue, receivables and cash are recorded in the statements, see [+@sec-accounting]
- @sec-incentives: once you have handed work to others, how you know whether they do it right, see [+@sec-incentives]
- @sec-uncertainty: what evidence can change a decision, see [+@sec-uncertainty]

## Analysis

### Revenue can be written down, but someone has to hold the money

False revenue leaves traces. The customers have not paid, the receivables keep growing, and sooner or later someone asks why the money does not come in. So when you see a high profit, ask next: where is the money?

If the answer is “in the bank”, it should be easy to check. This company’s answer was “with a trustee”. The money was not in an account in the company’s own name, the company could not see all transactions, and outsiders saw only a letter of confirmation. Each additional person in between is one more place where something can be forged.

### Who provided each piece of evidence

The supervisory board had five kinds of information. Some seemed to support the company, others to speak against it. A more useful question is: if the company were lying, would this piece of evidence still look the way it does?

| Evidence | Where the information comes from | Would it change if the company were lying |
| --- | --- | --- |
| The company’s denial | Those who are being questioned | No |
| Audit opinion | The auditor; depends on what it checked | Not necessarily; this has to be asked |
| Ban on short selling | The supervisory authority, concerned with the share price | No; it did not check the books |
| The newspaper’s investigation | Internal documents, and direct contact with customers | Yes |
| Direct confirmation by the bank | The one who holds the money | Yes; the supervisory board did not have it yet |

The first three pieces of evidence look like a lot when added up, but none of them can reliably tell true from false. So the question the supervisory board should have asked the auditor first is: was the balance of the trust accounts confirmed directly with the banks, or was the confirmation passed on by someone else?

### Which step costs least and tells most

| Option | Cost and time | Can it tell true from false |
| --- | --- | --- |
| Trust the audit opinion | None | No |
| Ask the management board to explain | Very little | No; those who answer are those being questioned |
| Order an outside investigation | High, several months | Yes, provided that it can get the documents |
| Ask the banks to confirm directly | Very low, days to weeks | Yes, at least for the largest question |

**The last two should both be done, and the last one first**. An investigation covers a lot, and the management board can delay it. A bank’s confirmation has only two results, the money is there or it is not. The supervisory board should also write down in advance: if there is still no confirmation by a certain day, act as if the money did not exist.

## The result

### From the report to insolvency

| Date | What happened |
| --- | --- |
| Late October 2019 | The supervisory board orders an investigation by KPMG. KPMG reports to the supervisory board and keeps the right to publish the results itself |
| April 28, 2020 | KPMG’s report is published. The company says that no evidence of false accounting was found |
| June 2, 2020 | BaFin considers that the company’s announcements misled the market and reports it to the public prosecutor |
| June 16, 2020 | EY informs the company that, according to the banks concerned, the confirmations of balances of 1.9 billion euros are forged |
| June 22, 2020 | The company announces that these deposits probably do not exist |
| June 25, 2020 | The company files for insolvency |

Sources: pages 40 to 42 of the ESMA report, page 1618 of the parliamentary report. For the day the investigation was ordered, ESMA’s timeline gives October 21 and the parliamentary report October 31.

The supervisory board took the third option, and the parliamentary committee considers it an important step in bringing the problem to light. But KPMG’s conclusion was not understood. The [report](https://dserver.bundestag.de/btd/19/CD30900/Dokument%2055%20geschw%C3%A4rzt%20MAT%20A%20KPMG-1.01,%20Berichte,%20Bericht%20%C3%BCber%20Sonderuntersuchung%20vom%2027.4.20.pdf) said that for this part of the revenue from 2016 to 2018 it could state neither that it existed nor that it did not, because the documents needed had not been provided. Payments of about 1 billion euros into the trust accounts were not sufficiently proven. What bank statements did prove was a different 85 million euros, which had been paid to the group’s own bank (pages 12, 13, 15 and 16).

For many things, “cannot be proven” only means that there is not enough evidence. Bank deposits are different: it takes only one letter to prove them. If this letter still cannot be had after half a year of investigation, that is strong evidence in itself. The parliamentary committee also criticized that the report did not say this in words that an ordinary person could understand (page 1619).

### What was in the trust accounts

The parliamentary committee’s conclusion is that the partners’ business did not exist and that the trust accounts with 1.9 billion euros had never existed. An examination ordered by the insolvency administrator reached the same conclusion (page 1608 of the report). The committee also holds that this business made up about half of revenue and 90% of profit in 2018, and that without it the company’s real business very probably made a loss (pages 1609 and 1610).

1.9 billion euros is about 1.7 times the total net profit that the company published for 2014 to 2018 (this book’s arithmetic).

### What each of the four checks missed

| Who checked | What was not done | Based on |
| --- | --- | --- |
| Supervisory board | Believed the management board for years. Before 2019 it had no audit committee, a group whose special task is to check the accounts | Parliamentary report, page 1610 |
| The company’s own compliance department | Set up only in 2019, and still without written working rules at the time of the insolvency | The same, page 1611, testimony of the head of the department |
| Auditor EY | For the years 2014 to 2018 did not ask the banks to confirm the balances, and obtained only the trustee’s confirmation | The same, page 1624 |
| Two-stage supervision of accounts | The private body DPR checks first, BaFin second. DPR at first assigned only one person, and had not finished when the company became insolvent | The same, pages 1681 and 1683 |

EY was an independent auditor, but relied only on documents supplied by the trustee. BaFin’s ban on short selling was based mainly on information passed on by the public prosecutor. It came from Wirecard’s lawyers, and the prosecutor had not verified it first (pages 1685 and 1686). DPR depended on the company’s voluntary cooperation. The supervisory board relied on the audit opinion.

```{figure}
//| figure: wirecard-sources
//| label: fig-wirecard-sources
//| fig-cap: "What each check relied on, drawn from the report of the parliamentary committee. In its audits of 2014 to 2018 the auditor did not ask the banks to confirm the balances."
```

**Each layer took the one before it as its basis, and none of them looked directly at the money**. So the four layers together were no more reliable than one. Nor was it a special technique that uncovered the matter. The KPMG partner in charge of the investigation testified that they had carried out standard audit procedures, and one of these is to ask third parties for direct confirmation (page 1618).

### What those who check want

The auditor is paid by the company it audits, and gains from getting the contract for the next year. This is one possible reason, but the reports named above did not find that it was the reason for EY’s failure.

In April 2023 the German supervisory body for auditors fined EY 500,000 euros and barred it for two years from accepting new audits of listed and other important companies, on the ground that the audits for 2016 to 2018 had violated professional duties. When this was reported, the formal decision had not been issued yet, and those concerned could still object. EY expressed regret and said it had taken measures to improve ([report by LTO](https://www.lto.de/recht/kanzleien-unternehmen/k/wirecard-apas-sanktionen-wettbewerbsverbot-neumandate-geldbussen-ey)).

### Where the proceedings stand

As of December 24, 2026:

- **Criminal**: three former managers are on trial before the Regional Court Munich I, which opened the trial in December 2022. On December 10, 2026 the prosecution asked for 13 years in prison for the former chief executive, who denies the accusations and states having had no knowledge of it. Another defendant has confessed and testified for the prosecution. The judgment is set for January 14, 2027, and can still be appealed after that ([LTO](https://www.lto.de/recht/kanzleien-unternehmen/k/plaedoyer-und-strafantraege-wirecard-prozess-staatsanwaltschaft-fordert-13-jahre-haft-markus-braun), [ORF](https://orf.at/stories/3450612/))
- **Civil**: in September 2024 the same court ordered three former members of the management board to pay 140 million euros in damages to the insolvency estate, because of an unsecured loan and the purchase of a bond. The court rejected the claim for damages against a former member of the supervisory board. Its reason was that this member had violated the duty to supervise, but that it could not be established that action by the supervisory board would have prevented the loss ([LTO](https://www.lto.de/recht/kanzleien-unternehmen/k/wirecard-klage-insolvenzverwalter-jaffe-aktg-pflichtverletzungen-urteil-5-hko1745221); the judgment was not final at the time)
- **Shareholders**: in November 2025 the Federal Court of Justice ruled that shareholders who claim damages because they were deceived rank behind ordinary creditors ([LTO](https://www.lto.de/recht/kanzleien-unternehmen/k/bgh-ixzr12724-wirecard-insolvenzmasse-forderungen-aktionaere-urteil))

### What was changed afterwards

Germany changed its laws in 2021. The management board of a listed company now has to set up internal controls ([section 91 of the Stock Corporation Act](https://www.gesetze-im-internet.de/aktg/__91.html)). The supervisory board has to have an audit committee, whose members can put questions directly to the heads of the departments concerned through its chair ([section 107](https://www.gesetze-im-internet.de/aktg/__107.html)). Since 2022, BaFin alone has been responsible for supervising accounts, in place of the two stages. Which rules apply to your own company should be confirmed with a local lawyer.

### Which conclusions have a basis

| Judgment | Based on | How reliable |
| --- | --- | --- |
| The 1.9 billion euros in the trust accounts did not exist | The banks’ answers, the company’s announcement, the parliamentary committee, the examination ordered by the insolvency administrator | There is evidence |
| The audits did not include direct confirmation by the banks | Parliamentary committee | There is evidence |
| The supervisory board lacked a critical attitude | Parliamentary committee | Assessment by a political institution |
| Who planned it, who knew | Accusations of the prosecution, denied by the main defendant | No judgment yet |
| If the banks had been asked for confirmation in 2016, it would have been found earlier | No way to test this | Conjecture, but with good reasons |

## What does not carry over

- Most small companies have no supervisory board and need no audit. Their more common risk is that the same person receives money, makes payments, keeps the books and checks them against the bank
- Documents of third parties were forged here. Ordinary bookkeeping mistakes can be found with ordinary checks
- Germany’s two-stage supervision of accounts has been abolished and must not be taken for the present situation

What a small company can use is the same principle: get evidence directly from whoever holds the thing, and not by way of the person being checked.

- The owner logs in to look at the bank balance, and does not rely on a screenshot from someone else
- One person prepares payments, another approves them
- Every year, contact the largest customers and suppliers directly and check what is owed
- When stock is counted, the person who counts is not the person who runs the warehouse

## Questions

First write down your own answers, then look at the ones below.

1. **Cannot be proven**: before the investigation begins, you think that the chance that the trust accounts exist is 50%. If they exist, the chance of getting the bank’s confirmation within half a year is 95%; if they do not, it cannot be had. After half a year it has not come. What do you now think the chance is that they exist? And if you had started at 80%?
2. **The screenshot**: your company has 12 employees. One accountant alone receives money, makes payments and keeps the books, and sends you a screenshot of the bank balance every month. You trust this person. Which things have to change at the least?
3. **Who picks the sample**: every quarter the head of sales hands in a report on customer satisfaction. The head of sales picks the customers who are asked, and gets a bonus that depends on the score. For four quarters in a row the report has shown 95 points. What can it tell you? How would you change it?
4. **Two layers of checks**: someone suggests: “Let us have another firm review the statements that the accountant has drawn up; that would be safer.” When does a second layer help, and when does it not?

### Answers

1. **About 4.8% and about 17%**. Starting from 50%: the chance that the accounts exist and there is no confirmation is 50% × 5% = 2.5%; the chance that they do not exist is 50%; so existing accounts make up 2.5 ÷ 52.5 = 4.8%. Starting from 80%: 4% ÷ (4% + 20%) = 17%. Even someone who trusted the company a great deal should change their mind at this point. The 95% is an assumed number, but whenever proof is easy to get, its absence says a lot.
2. **Three things**. Get view-only access to the bank yourself and look at the transactions directly every month. Have the accountant prepare payments, and you or another person approve them. Once a month, have someone who does not keep the books compare the bank transactions with the books. Together these take about one or two hours a month and have nothing to do with whether you trust this person. They also protect the accountant: if something goes wrong, it can be shown who did not cause it.
3. **It says almost nothing about whether customers are satisfied**. Unsatisfied customers have probably not been picked, and the person who picks gains from a high score. Have someone else draw customers at random from the full list, have someone else contact them, and also look at numbers that the head of sales does not control, such as the renewal rate and the number of complaints.
4. **The second layer helps if it uses independent information**. If the second firm only reads the statements of the first, both layers make the same mistake. If it asks the bank, the customers and the suppliers directly for confirmation, it can find what the first one missed. Before you spend the money, ask: from whom does it get its information?
