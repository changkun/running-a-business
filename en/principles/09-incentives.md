---
status: done
synopsis: "What contracts, bonuses and checks can and cannot do, derived from the fact that people want different things and know different things. You will be able to judge how far a piece of work can be delegated."
---
# Delegation and Incentives {#sec-incentives}

This chapter answers one question: once you have handed work to someone else, how do you get them to do it as agreed? The answer is to agree on a result that can be seen, to give them a share in a good result, and to check a small part of the work. All three cost something, and each has things it cannot do. So how much of the deciding you hand over depends on whether the result can be measured and how large the loss is when something goes wrong. How to do it in practice is in [+@sec-p-delegation] and [+@sec-p-contracts].

## Starting facts

This chapter uses the two halves of one fact: people differ in what they want, and they differ in what they know.

When one party hands work to another, the first is called the principal and the second the agent. Owner and employee, company and contractor, shareholders and managers, lender and borrowing company, head office and franchisee are all related in this way.

The example in this chapter is an invented company that repairs air conditioners. The owner no longer goes to customers in person and has hired technicians to do the repairs.

## Derivation

### Step 1: there is a problem only when both things are present

|  | Both know the same | The agent knows more |
| --- | --- | --- |
| Same interests | No problem | The agent tells you unasked |
| Different interests | Write it into the contract; no result, no payment | The agent may do less, and you cannot tell |

The problem is only in the bottom right corner. So there are only two kinds of remedies: bring the interests closer together, or bring the information closer together. Bonuses are of the first kind, checks and reports of the second, and the contract writes both down.

An owner who does all the work alone does not have this problem. It appears when the first person is hired.

Different interests do not mean that the other side is dishonest. The technician wants to go home early, the owner wants fewer calls about repeat repairs, and both wishes are normal. What rules have to deal with is how ordinary people behave under ordinary pressure.

### Step 2: effort that cannot be seen

After each repair, the technician can spend 12 more minutes checking the work. With 100 repairs a month, that is 20 hours. Suppose that:

- For the technician, an hour of extra effort is worth 15 euros, so 20 hours are worth 300 euros
- With careful checks, repeat repairs fall from 18 to 10 a month. Each repeat repair costs the company 100 euros, so the company saves 800 euros

Taken together, this is worth doing, and the two sides gain 500 euros in all. But for a technician on a fixed wage, the effort is theirs and the savings are the company’s, so there is no reason to do it. If the owner could see whether the checks are done, it would be enough to write them into the contract. But the owner is not there, and many repeat repairs may also come from poor parts, an explanation the technician can always give.

When you cannot see what the other side does after signing the contract, this is called hidden action. The loss it causes, together with the money spent on reducing that loss, is called agency cost. The economists Jensen and Meckling introduced this concept in 1976 ([abstract](https://ideas.repec.org/a/eee/jfinec/v3y1976i4p305-360.html)).

### Step 3: paying by result also pays for luck

Effort cannot be seen, but the number of repeat repairs can. The owner can agree to pay a bonus of 500 euros when there are no more than 13 repeat repairs in a month.

The number of repeat repairs depends on effort and also on luck. Assume that repeat repairs are independent of each other and that the monthly number varies at random around its average, and calculate with the Poisson distribution, which is common in statistics:

| What the technician does | Average repeat repairs | Chance of no more than 13, which earns the bonus |
| --- | --- | --- |
| Checks carefully | 10 | 86% |
| Does not check | 18 | 14% |

Careful checking raises the chance of the bonus by 72 percentage points, which is worth 361 euros on average. That is more than the 300 euros of effort, so the technician will do the checks. The company pays 432 euros of bonus on average and saves 800 euros, so it gains too.

But this has two costs. A careful technician misses the bonus in about one month out of seven through no fault of their own. When income goes up and down, people ask for higher average pay, or leave. And a technician who does not check still has a 14% chance of getting the bonus for nothing.

The larger the part of luck in the result, the larger these two costs. If the technician does only 25 repairs a month, the average numbers of repeat repairs are 2.5 and 4.5. With the limit set at 3, the chances of getting the bonus are 76% and 34%, only 42 percentage points apart. The effort is worth 75 euros, but the bonus has to be 181 euros or more to have any effect. With a small sample, the result does not tell you much about effort. This is the same reasoning as in [+@sec-uncertainty].

Two things follow:

- **The better the result reflects effort, the better it suits payment by result**. When the result is decided mainly by the market, the weather or other people, pay should be mainly a fixed wage
- **Any information that helps to judge effort is useful**. Examples are photos of the finished work, records of checks, and the repeat repair rates of other technicians in the same month. Holmström proved in theory in 1979 that such information can improve a contract even if it is not perfect ([abstract](https://ideas.repec.org/a/rje/bellje/v10y1979ispringp74-91.html))

### Step 4: reward only what can be measured, and nobody does the rest

Repeat repairs are known only after several weeks, the number of repairs on the same day. Suppose the owner finds that the numbers on repeat repairs come too late, and pays the bonus by number of repairs instead: 10 euros for each repair.

|  | Fixed wage | Plus €10 per repair |
| --- | --- | --- |
| Repairs per month | 100 | 140 |
| Repeat repairs per month | 18 | 35 |
| Gross margin on repairs, €60 each | €6,000 | €8,400 |
| Cost of repeat repairs, €100 each | −€1,800 | −€3,500 |
| Bonus | 0 | −€1,400 |
| Left for the company, before the fixed wage | €4,200 | €3,500 |

The number that can be seen has gone up by 40%, and the company has 700 euros less a month. The technician has broken no rule. Their time is limited, and the bonus made them hurry each repair in order to visit more customers.

```{figure}
//| figure: repair-visit
//| label: fig-repair-visit
//| fig-cap: "One technician’s month, seen from the office and from the customer’s home. The money left is before the fixed wage. How the bonus is cut for repeat repairs is explained in the first of the four ways below. Fictional numbers."
```

Holmström and Milgrom analyzed this situation in 1991: when a person has several tasks and one of them is hard to measure, rewarding another draws effort away from it, so a fixed wage is sometimes better. Their example is paying teachers a bonus by test scores ([paper](https://people.duke.edu/~qc2/BA532/1991%20JLEO%20Holmstrom%20Milgrom.pdf)).

Actual studies show both sides:

- **When output is easy to count and quality easy to check, the effect is large**. An American auto glass company changed from hourly wages to pay per piece, and output per person rose by 44%. Part of this came from capable people staying and joining ([Lazear, 2000, abstract](https://ideas.repec.org/a/aea/aecrev/v90y2000i5p1346-1361.html))
- **When a rule has a loophole, people use it**. At a large software company, commission jumped in steps with quarterly results. The salespeople moved the closing of deals to the quarter that suited them and gave larger discounts, and the company took in 6% to 8% less as a result ([Larkin, 2014, abstract](https://econpapers.repec.org/RePEc:ucp:jlabec:doi:10.1086/673371))

There are four ways to deal with this:

1. **Measure quality as well as quantity**. For example, take 40 euros off the bonus for each repeat repair. A careful technician with 100 repairs and 10 repeat repairs gets 1,000 − 400 = 600 euros. One who also does 100 repairs but does not check has 18 repeat repairs and gets 280 euros. The 320 euros lost are more than the 300 euros of effort for the checks. One who hurries, with 140 repairs and 35 repeat repairs, loses the whole bonus. So neither hurrying nor leaving out the checks pays
2. **Use no bonus**. Pay a fixed wage, and keep up quality through checks and conversations
3. **Give the tasks to different people**. One is responsible for quantity, another for checking
4. **Reward a number that is closer to the final purpose**. For example, gross margin after repeat repairs instead of the number of repairs

The number by which money is divided also decides where the two sides disagree. Suppose a franchise store pays head office 6% of its sales. A promotion raises sales by 10,000 euros and the cost of goods by 7,000 euros, and the promotion itself costs 4,000 euros. Head office gets 600 euros more. The store, after paying these 600 euros, loses 1,600 euros. Head office looks at sales and the store looks at profit, so head office will keep recommending promotions. If the money were divided by profit, the two would be closer in what they want, but the profit has to be reported by the store itself, which is harder to check.

### Step 5: some things are hidden before the contract is signed too

Technicians who apply for a job know how skilled they are, and the owner does not. Suppose a good technician is worth 4,000 euros a month and a poor one 2,000 euros, half of the applicants are of each kind, and all of them say that they are good.

The owner offers the average, 3,000 euros. Good technicians can get 3,600 euros elsewhere and do not come. Those who are willing to come are all poor ones, worth only 2,000 euros. If you offer a price for the average, what you are left with is below average. This is called hidden information. You meet it when you buy used equipment, take over a company or lend to a company you do not know.

Saying that you are good costs nothing, and so it is of no use. What is useful is something that only the good side is willing to do:

- **Do it on the spot**, for example a small paid piece of work
- **Accept responsibility for the result**, for example a trial period, a warranty, or being paid in part by result
- **Show records that are hard to fake**, for example how to reach earlier customers

It also works the other way around: this is how customers see your company. When a little-known company offers a trial and a guarantee unasked, it is solving the same problem for its customers, see [+@sec-value].

The same problem arises between shareholders and lenders, and it is at its worst when a company is close to being unable to pay. Suppose a company has 60,000 euros of cash left and has to repay 100,000 euros next month. If it does nothing, the lenders get 60,000 euros back and the shareholders get nothing. If it puts all of the money into one project, there is a 20% chance of getting 150,000 euros and an 80% chance of losing everything. The average result is only 30,000 euros, half of what there was. But the shareholders have a 20% chance of getting 50,000 euros, and the money that would be lost was never going to be theirs. So the shareholders are willing to take the risk, and the lenders bear the cost. This is why lenders ask for collateral, guarantees and accounts before they lend.

### Step 6: checking costs money too, so check a sample

Besides paying a bonus, you can go and look. Checking everything is too expensive, but checking nothing does not work either. Suppose the technicians hand in 200 claims for parts a month, and checking one takes 10 euros of labor. A false claim brings an extra 50 euros. Whoever is found out loses the job, a loss of about 2,000 euros.

If each claim has a probability p of being picked, a false claim gains 50 euros and costs p × 2,000 euros on average. When p is above 50 ÷ 2,000 = 2.5%, a false claim does not pay. So checking only a small part is enough to keep most people from making false claims.

Now look at the total cost. The remaining losses in the table are assumed:

| Share checked | Cost of checking (€) | Remaining loss (€) | Total (€) |
| --- | --- | --- | --- |
| 0% | 0 | 3,000 | 3,000 |
| 10% | 200 | 300 | 500 |
| 50% | 1,000 | 50 | 1,050 |
| 100% | 2,000 | 0 | 2,000 |

Going from 10% to 100% costs 1,800 euros more in checking and reduces the loss by only 300 euros. A reasonable aim is to make the sum of the two as small as possible, and at that point there will still be some loss.

Checking a sample works under three conditions: nobody can guess beforehand what will be picked, a check really does show the problem, and something is really done when one is found. If any one of them is missing, the checks are only a formality.

### Step 7: the same person must not both do the work and record it

Checks rely on records. If the person who does the work also keeps the records, they can change the records as well. Suppose one person can make payments, keep the books and also compare them with the bank statements. They pay themselves an extra amount, enter it as the cost of parts, and say when comparing that everything is in order. Nobody can see it.

So the four things that happen to a payment have to be kept apart:

| Task | Example |
| --- | --- |
| Approve | Agree to the payment |
| Carry out | Pay it from the account |
| Record | Enter it in the books |
| Compare | Hold the bank statement against the books |

Once they are kept apart, two people have to work together to hide a payment. Suppose each person has a 2% chance of being willing to do so, and the two are independent of each other. The chance that both are willing is 0.04%. If the second person reports to the first and does not dare to object, the two are no longer independent, and the number no longer holds. This arrangement is called separation of duties. It prevents one person from doing something wrong and being able to hide it. It does not prevent two people from working together, or the person at the very top from ordering everyone to go along.

Separation of duties has a second half: **evidence must come directly from a third party**. To see the bank balance, log in to the bank yourself or have the bank answer you directly; do not rely on a screenshot forwarded by an employee. Evidence that has passed through the hands of the person being checked proves very little. When checks fail at large companies, it is often at this step, see [+@sec-c-wirecard].

The person who checks is an agent too. Their interests are not exactly the same as yours either, for example when they are paid by the one they check. So ask: if they find a problem, is it good or bad for them to say so?

### Step 8: a contract cannot cover everything

All the remedies so far have to be written into a contract. A contract works because the side that does not do its part has to pay for it. But it has three limits:

- **It cannot be complete**. Nobody can list beforehand everything that will happen later
- **Some things cannot be proved**. With words such as “the service must be careful”, a judge cannot tell in a dispute whether it was. Only what a third party can also establish can be enforced through a contract
- **Enforcing it costs money**. If you go to court over 500 euros, the lawyer’s fees are higher than that

So contracts are suited to things that are clear to see and involve large amounts: what is delivered, when it is paid for, the most that has to be paid in damages, how the contract ends. The rest depends on both sides wanting to go on doing business. Suppose cheating once brings an extra 1,000 euros, while continuing to work together is worth 200 euros a month and is expected to last another year, which makes 2,400 euros. As long as the work together will go on, cheating does not pay. When it is about to end, this reason disappears. So the final phase needs a contract most, for example on returning data, the last payment and the handover.

### Step 9: how far to delegate

Checks, bonuses and contracts all cost something. Putting them together answers how much of the deciding to hand over. Ask two things first: can the result be measured, and how large is the loss when something goes wrong?

|  | Small loss | Large loss |
| --- | --- | --- |
| Result can be measured | Hand over everything and look at the result | Hand it over, set a limit on the amount, check at regular intervals |
| Result is hard to measure | Hand it over and check samples of how it is done | Decide together, or keep the right to approve |

Not delegating has a cost too. The technician in the customer’s home knows best which part has to be replaced. If they have to call and ask every time, the customer waits and the owner’s time is used up as well. When the person who knows the situation decides, the decision is usually fast and good. So the principle of delegation is: give the decision to the person who knows the situation best, and then use bonuses and checks to deal with the difference in interests.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | What to change |
| --- | --- |
| Difference in interests between the two sides | Check more, or give the other side a share in the result |
| Effect of luck on the result | Make the bonus a smaller part of pay, raise the fixed wage |
| How well the result can be measured | Delegate more, pay more by result |
| Importance of tasks that are not measured | Lower the reward for the tasks that can be measured |
| Cost of checking | Check less, and use bonuses or delegate within narrow limits instead |
| Loss from a single mistake | Set a limit on the amount, separate duties, keep the right to approve |
| Time the two sides expect to work together | Fewer clauses are needed; rely more on reputation |

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| People look mainly at income and effort | Some care about the work itself, what colleagues think, or fairness | First ask what stands in the way, and use bonuses only as an addition |
| The agent knows how to do it well | New people, or a way of working that is not clear | Bonuses do not help; train them and show them how |
| There is only one principal | Two superiors ask for different things | Agree on the demands first, with only one person responsible for each result |
| The result is decided by one person | Teamwork, where nobody can say who contributed what | Pay the bonus to the group, and let its members see each other’s work |
| Something is done when a problem is found | The company depends too much on one person and does not dare | First find someone who can replace that person |
| Penalties can be enforced | The law limits deductions from wages and dismissals | Raise or lower the bonus and make no deductions from wages. The rules differ from country to country |

When only one measure is assessed, people improve that one first and neglect what is not assessed. This holds in companies of every size. So each time you add a measure, ask: what is the easiest bad way to make this number look better?

## Links to the other principles

- **@sec-value**: customers cannot see clearly either whether your product is good, and trials and guarantees make the difference in information smaller
- **@sec-accounting**: those who write the statements and those who read them want different things, so common rules and independent checks are needed
- **@sec-capital**: lenders and shareholders are principals too. Collateral, limits in the contract and voting rights are their remedies
- **@sec-uncertainty**: judging a person by the results of a few weeks is the same mistake as estimating a market from a few interviews
- **@sec-fixed**: a fixed wage is a fixed cost, and what is paid by result changes with the result. The risk of the two is carried by different people

## Check yourself

1. An owner does all the work in person. Is there any agency cost? What about after the first person is hired?
2. The sales of an ice cream shop depend mainly on the weather. Should most of the shop manager’s income come from a commission on sales?
3. The bonus of the support staff is calculated by the number of problems closed per day. What do you expect to happen? How would you change it?
4. In a certain job, cheating once brings 80 euros, and being found out costs 4,000 euros. How large does the share checked have to be at least? What if only half of the cheating that is picked can be recognized?
5. A company has only three people: the owner, a bookkeeper and a salesperson. The bookkeeper makes the payments and keeps the books. How can separation of duties be added with very little time?
6. The head office of a franchise pays its managers a bonus by the number of new stores. Write down three bad results that may follow.

### Answers

1. No, or almost none, because principal and agent are the same person. After the first person is hired there is: their interests are not exactly those of the owner, and the owner cannot see everything they do.
2. No. Luck plays too large a part: in good weather the manager is paid for nothing, and in bad weather is punished for nothing. Pay mainly a fixed wage, and add numbers the manager can influence, such as waste or waiting time, or a comparison with shops nearby.
3. The staff will close problems as quickly as possible or split one problem into several, and nobody will want to take the difficult ones. You can also look at the share of questions that are asked again and check a few conversations, or stop paying the bonus by number.
4. 80 ÷ 4,000 = 2%. If only half can be recognized, the actual chance of being found out is halved, so 4% have to be checked.
5. The owner logs in to the bank in person, looks at the statement once a week and compares it directly with the books; payments above a certain amount are approved by the owner; and when an account to be paid is added or changed, the owner calls the other side to confirm it. Approving and comparing are then no longer in the bookkeeper’s hands.
6. Stores are opened in places that are not good enough; they are opened too close together in one area and take customers from each other; and expected profits are overstated in order to find franchisees. All three make the number of stores look better while the profit of the franchisees falls. The assessment should also include the profit of the franchisees and whether stores are still open two years after they start.
