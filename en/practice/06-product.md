---
status: done
synopsis: "Rewrite requests for features as problems, rank them by number of customers, loss and development time, test them the cheap way first, and arrive at a ranked list of features and a list of what to stop."
---
# Product Decisions {#sec-p-product}

The aim is to spend limited development time on problems that customers are willing to pay for. At the end of this chapter you will have two lists: a ranked list of features, and a stop list that says what you will not do and what you will remove.

It rests on two principles: only a difference that is useful to customers and hard for others to copy brings a profit ([+@sec-competition]); and for most ideas you do not know whether they are any use until they are made, so spend a little money on a trial first ([+@sec-uncertainty]).

The examples in this chapter are software. A restaurant that adds a dish or a factory that adds a size goes through the same steps, with equipment, materials and labor in place of development hours.

## What you need

- All requests for features received in the last three months, with who asked and on which day
- The reasons why customers left, from [+@sec-p-retention]
- The opportunities that did not close, and why, from [+@sec-p-sales]
- Customer problems that keep coming back, from [+@sec-p-delivery]
- For each existing feature, how many customers used it last month
- The hours available for development in the next three months, and the hours spent on repairs and maintenance last month

## Steps

1. **Write every request for a feature as a problem**: who has it, how often, and how much they lose
2. **Rank the problems by number of customers, loss and development cost**
3. **Test in the cheapest way first**, for example by doing the work by hand or with a demo version
4. **Write down the expected result before release, and check it when the time comes**
5. **Remove features that nobody uses, to reduce maintenance**

### Write the request as a problem

Customers usually name a solution straight away, for example “add a text message reminder”. If you do just that, their problem is often still there. First ask what happened the last time, then rewrite the request:

| What the customer says | Rewritten as a problem |
| --- | --- |
| Add a text message reminder | About 6 clients a month do not read their email, and the staff have to phone them, which takes 1 hour in all |
| We need a connection to our bookkeeping system | Files are moved from one place to the other every month, which takes 1 hour |
| We want the emails in our own colors | No loss can be found; they would just like them to look nice |
| You should be using AI | They cannot say what should become faster or more accurate |

For the last two rows no particular loss can be found. Make a note of them for now and leave them off the list.

### Does the product lack something, or was too much promised?

Customers who left and customers who did not buy bring requests too. Before you put one on the list, check what the customer was told at the time. If the quote listed a feature that the product does not have, or someone said “that’s coming soon” while selling, the problem lies in the promise. Correcting the quote and the description is cheaper than building the feature. Only if the promise was accurate, the customer used the product seriously, and the result still was not reached, does the product lack something.

If you listen only to present customers, you miss two groups: those who did not buy because a feature was missing, and those who have already left. If you listen only to the customers who speak up most, you take their habits for what everyone needs.

## How to rank

Fill in three numbers for each problem:

- **How many customers have it**, and how many you asked in all
- **Total value per month**: the hours customers save times the cost of an hour of their work, or the cost of service that you save yourself
- **Development hours**, including testing and writing the instructions

Then calculate one number:

value per development hour = total value per month ÷ development hours

Rank from large to small until the hours are used up. Development usually takes longer than estimated, so fill only 60% to 70% of the time and leave the rest for maintenance and surprises.

This number is only for ranking. There are few customers, and the hours are estimates too, so two items that differ by less than a factor of two can be treated as equal. Then look at which one is finished sooner.

## A worked example

The document software is an invented product that helps accounting firms collect documents from their clients, at 100 euros a month. [+@sec-c-documents] ends when the trials of the first four firms begin, with the result unknown.

Below is what happened afterwards. [+@sec-p-marketing], [+@sec-p-delivery] and [+@sec-c-germany-sweden] all build on it.

Two of the first four firms met the standard, fewer than the three required in advance, so the owner did not develop the full version. The owner changed the steps for preparing the list of clients and sold a second group of six trials, with a new rule written down before they began: develop only if at least four of the six meet the standard and turn into regular customers. In the second group five met the standard and four moved to 100 euros a month. With the two from the first group, there are six regular customers. The rule has been met, and the full version can now be developed. The time is three months, about 300 hours.

### First look at the cost of the simple version

The simple version can send reminders automatically; the owner has to check by hand which documents are missing. Together with answering questions, that takes 2.5 hours a month per firm. With the owner’s time counted at 50 euros an hour, it is 125 euros, and the customer pays only 100 euros. Counting only this time, every additional customer adds 25 euros a month to the loss. With 20 customers it would take 50 hours a month.

So the first item hardly needs discussing. What it saves is the company’s own time, and no customer asked for it. If you look only at requests from customers, you miss it.

### The list of features

Ten trial customers were asked, and there is one large customer still in talks. The time of the customers’ staff is counted at 35 euros an hour.

| Problem | Firms that have it | Total per month (€) | Development hours | Per development hour (€) |
| --- | --- | --- | --- | --- |
| 1 Missing documents are checked by hand | 10 | 1,050 | 100 | 10.5 |
| 2 Clients take a photo and do not know how to upload it | 7 | 368 | 40 | 9.2 |
| 3 Some do not read email and have to be phoned | 3 | 105 | 24 | 4.4 |
| 4 The firm’s owner cannot see the progress each month | 4 | 70 | 16 | 4.4 |
| 5 Has to run on the large customer’s own server, with three levels of approval | 1 | 300 | 150 | 2.0 |
| 6 Files have to be moved into the bookkeeping system | 2 | 70 | 80 | 0.9 |
| 7 Emails in the firm’s colors | 4 | 0 | 12 | 0 |

Row 1 assumes that automatic checking can bring the owner’s 2.5 hours a month per firm down to 0.4 hours, which saves 105 euros. Row 5 is calculated with the 300 euros the large customer is willing to pay. The first four rows and rows 6 and 7 are all calculated for ten trial customers. Only six are regular customers now, so the real value is somewhat smaller, but since every row is calculated in the same way, the numbers can still be used for ranking.

Doing everything would take 422 hours, more than the 300 available. The owner chooses the first four items, 180 hours in all or 60%. Of the remaining 120 hours, 60 are kept for maintenance and 60 for estimates that turn out wrong.

One check: if item 1 takes twice as long, its value per development hour falls to about 5.3 euros. It then ranks behind item 2 but is still among the four chosen. The four items to be done stay the same, so work can begin. But the four together would then take 280 hours, and the time kept for maintenance and surprises would be almost used up. So once item 1 is done, rank the list again with the hours it took.

Item 6 deserves a second look. In the first round of selling, two qualified opportunities did not close because there was no connection to their system, see the records in @sec-c-documents. Even with the gross margin of these two firms, 140 euros a month, the number is only 2.6 euros. Use a cheap way first: provide a file to download that customers import themselves. Making this file takes only a few hours. If more firms fail to buy for this reason later, calculate again.

### The stop list

Write down what you will not do as well, or someone will bring it up again every month.

| Will not do | Reason | When to think about it again |
| --- | --- | --- |
| Running on the customer’s own server, three levels of approval | Only one firm wants it, see the next section | At least three ask for it and are willing to pay for the development |
| Connection to the bookkeeping system | Two firms have the problem; use an export file instead for now | Within one quarter, three more do not buy because of it |
| Emails in other colors | No loss can be found | A customer leaves because of it |

## Saying no to a large customer

This firm of 60 people is willing to pay 300 euros a month, three times as much as an ordinary customer. Its condition is that the software runs on its own server and gets three levels of approval.

First work out the money:

| Item | First year (€) | Every year after (€) |
| --- | --- | --- |
| Revenue, 12 × 300 | 3,600 | 3,600 |
| Development, 150 hours × 50 | −7,500 | 0 |
| Separate maintenance, 4 hours a month | −2,400 | −2,400 |
| Variable cost of serving it, 90 a month | −1,080 | −1,080 |
| Left over | −7,380 | 120 |

The first year loses 7,380 euros, and every year after leaves only 120 euros. Even in several decades the money would not come back.

Then work out the costs that the table does not show. 150 hours are half of three months’ development time. Automatic checking would be delayed by at least six weeks, and checking by hand for the six regular customers would cost about another 950 euros. At 17 hours per customer won, as in @sec-c-documents, the same 150 hours could bring about 9 new customers.

```{figure}
//| figure: card-wall
//| label: fig-card-wall
//| fig-cap: "The wall for the next three months and the stop list. The height of a card is its development hours. Switch to accepting the large customer’s request to see what changes on the wall. Fictional numbers."
```

Finally, see whether others need it too. None of the ten trial customers has ever mentioned approval or a server of their own. Once it is built, the company has to maintain two versions, and every later change has to be made twice.

So the answer to the conditions as they stand is no. Give it the same day, and say what you can do:

> Thank you for explaining your approval process so clearly. At the moment you are the only firm that needs the software on its own server, and we couldn’t maintain that in the long run, so I don’t want to promise it. Two things are possible with the version we have now: the person in charge gets a list of open items every week, and you can export all your data at any time. If those two would solve most of the problem, we could start with a six-week trial.

What one large customer asks for is not necessarily what other customers need. But do not refuse every time either. Calculate again if any one of these is true:

- The other side pays for the development separately, here 7,500 euros, and pays for maintenance every year, and the rights stay with the company
- Three or more customers have the same problem
- It can be met without changing the product, for example with one more report, or by doing the work by hand

How to put development fees and rights into the contract is in [+@sec-p-contracts].

## Test in the cheapest way first

In 2009 Microsoft summed up the experiments on its own websites: of the changes designed to improve a certain measure, only about one third did improve it ([Kohavi and others, Section 5.1](https://ai.stanford.edu/~ronnyk/ExPThinkWeek2009Public.pdf)). That is a company with many people and many customers. A small company has no reason to assume that it guesses better, so for every item ask first: can we find out whether it is any use without developing it?

| Method | How to do it | Suited to finding out |
| --- | --- | --- |
| Do it by hand | You do the work by hand in the background; the customer sees the result | Whether the result is useful |
| Demo version | A few screens; ask customers to say where they would click at each step | Whether customers understand it |
| Take the money first | State the delivery date and the conditions for a refund, and ask customers to order in advance | Whether they are willing to pay |
| Use a tool that exists | Put it together from spreadsheets or other companies’ services | Whether they will use it often |

An example: the text message reminder takes 24 hours to develop. The owner does not develop it yet. From the clients who hand in documents late, the owner picks 40 at random, sends text messages to half of them by hand from a phone, and goes on sending emails to the other half. Before sending text messages, check the local rules and get the firms’ consent. Before starting, the owner wrote down: the text message group must be ahead by at least 3 people, or the feature will not be built.

| Kind of reminder | Handed in within three days | 95% confidence interval |
| --- | --- | --- |
| Text message | 13 of 20 people | 41% to 85% |
| Email only | 8 of 20 people | 19% to 64% |

The two intervals overlap, so this does not prove that text messages are better. Even if both kinds of reminder worked equally well, the chance that the text message group happens to be ahead by 3 or more is about one in five. But the difference reaches the standard written down in advance, development takes only 24 hours, and a mistake can be taken back. So build it, and write down the expected result. This test took two weeks and 5 hours.

A feature that is hard to undo and takes several hundred hours needs stronger evidence, for example customers who pay in advance.

## Write down what you expect before release, and check it later

Before each feature is released, write four lines: who will use it, which number you will look at after 30 days, how much counts as success, and what you will do if it is not reached.

Suppose that three months later the first two items have been released:

| Feature | Expected, written down in advance | After 30 days | Decision |
| --- | --- | --- | --- |
| Automatic checking | The owner’s time per firm falls from 2.5 to 0.4 hours a month | 0.9 hours; blurred photos still have to be looked at by hand | Not reached. Take 40 hours from the time kept in reserve to improve the photo check |
| Photo upload | At least four of the six firms have clients who use it every week | Five firms | Reached, keep it |

After the improvement, the first item came down to 0.4 hours. The cost of serving a firm is now 20 euros of time plus about 10 euros for the server, 30 euros in all. Only then does the price of 100 euros a month leave a gross margin of 70 euros.

Without a number written down in advance, the first item would probably have been called a success: the time had already fallen by more than half, after all.

## Remove features that nobody uses

Every feature has to be maintained. When something else changes, it has to be tested again; when a customer asks about it, someone has to answer. Suppose the product already has 20 customers and 80 hours of development time a month, of which 28 hours or 35% go into maintenance. The owner counted how many firms used each feature last month:

| Feature | Customers who used it | Maintenance per month | Decision |
| --- | --- | --- | --- |
| Register of paper documents | 0 firms | 2 hours | Remove |
| Daily summary by email | Opened by 2 firms | 1 hour | Remove, there is a weekly list already |
| Editing your own reminder templates | 1 firm | 4 hours | Replace with three fixed templates |
| Monthly progress table | 9 firms | Half an hour | Keep |
| Full export at year end | 0 firms | Half an hour | Keep |

The first three save 7 hours a month. Maintenance falls to 21 hours, or 26%. In a year that is 84 hours, about 4,200 euros.

The last row shows that something nobody used last month is not necessarily useless. Some features are used only once a year, or only when something goes wrong. Before you remove one, ask two questions: when is it supposed to be used? What would customers lose without it?

Removing takes four steps: tell the customers who have used it and explain what they can do instead, allow one month, export the data that belongs to it, and then take it out of the product and the instructions.

## How to judge

| Number | How to calculate it | How to use it |
| --- | --- | --- |
| Share of customers using a new feature | Customers who use it weekly 30 days after release ÷ customers who should be using it | If it is below the number written down in advance, find out why or take it back |
| Days from idea to test | From writing down the problem to the first evidence from a customer | If it is more than a month, your way of testing is too heavy |
| Maintenance as a share of development time | Hours for repairs and maintenance ÷ all development hours | If it keeps rising, clear up first and add new features afterwards |

There are no accepted standard values for these three numbers. Compare them with your own from the last quarter.

| Situation | What to do |
| --- | --- |
| Several customers have it, the loss is large, development is short | Do it this quarter |
| Several customers have it, development is long | Split it into steps, and do the first by hand |
| Only one customer has it | The customer pays, or it goes on the stop list |
| Nobody can name a loss | Do not do it; ask the customer to tell you the next time it happens |
| A competitor has it and you do not | First check whether a customer has left because of it; if not, do not do it |

## Common mistakes

| Mistake | Consequence | What to do instead |
| --- | --- | --- |
| Building what the customer says | It gets built, and the problem is still there | Ask first what happened the last time |
| Doing first what the loudest customer wants | One or two customers decide the list | Count how many have the problem |
| Answering every request with “that’s coming” | Customers keep waiting and are disappointed in the end | Say clearly yes, no, or when you will look at it again |
| Filling all of the development time | One breakdown delays everything | Leave 30% to 40% free |
| Counting a release as finished | You do not know whether it is any use | Write down what you expect, and check after 30 days |
| Only adding, never removing | Maintenance grows, and new features take longer and longer | Remove some once a quarter |
| Agreeing to special development to win one contract | Revenue once, maintenance for years | Work it out for two years with the table above |

## Decision exercises

1. **Ranking**: 12 customers have problem A, each loses 40 euros a month, and it takes 60 hours to develop. 3 have problem B, each loses 300 euros a month, and it takes 50 hours. 30 have problem C, each loses 5 euros a month, and it takes 20 hours. Which do you do first? What do you have to confirm before that?
2. **A large customer**: a supermarket asks a bakery for daily deliveries of a special sugar-free bread. The bakery would have to buy equipment for 9,000 euros, and the gross margin from this business is 250 euros a month. No other customer has asked for it. Do you accept?
3. **Remove three items**: remove three items from your own list of features, menu or range of services, and write one sentence of reason for each.

### Answers

1. **B first**. The value per development hour is 480 ÷ 60 = 8 euros for A, 900 ÷ 50 = 18 euros for B and 150 ÷ 20 = 7.5 euros for C. C, which the most customers have, comes last, because the loss of each is small. Only 3 customers have B, so first confirm how the 300 euros a month were worked out, then do the work by hand for one of them for a month. If the real loss is only 100 euros, B falls to 6 euros and A should come first.
2. **Do not accept on these terms**. It takes 9,000 ÷ 250 = 36 months just to get back the money for the equipment, without counting repairs, and the supermarket can stop at any time. You can propose one of three conditions: the supermarket carries part of the cost of the equipment; it signs for two to three years with a guaranteed minimum quantity; or you first make the bread once a week on the equipment you have and see how much sells.
3. **Check whether each reason is one of these three**: nobody uses it, and it is not something used once a year or only when things go wrong; it costs more time to maintain than it is worth; there is a simpler alternative. “I don’t like it” and “it’s old” are not reasons. A month after removing them, count how many customers have asked about them.

## Your own numbers

List of features:

| Problem: who, how often | Customers who have it | Total value per month | Development hours | Value per development hour |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |
|  |  |  |  |  |

Stop list:

| Will not do or will remove | Reason | When to think about it again |
| --- | --- | --- |
|  |  |  |
|  |  |  |
|  |  |  |

**Done when**: you have a list of features ranked by value and development time, and only 60% to 70% of this quarter’s development time is filled. You have a stop list of at least three items, each with a reason. For the feature at the top of the list, the expected result and the date for checking it are written down.
