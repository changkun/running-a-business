---
status: done
synopsis: "How to decide when the evidence is incomplete: how small a sample is too small to rely on, the most that a trial can be worth, and when to look at the worst result first. You will be able to choose the right approach for a decision."
---
# Uncertainty and Evidence {#sec-uncertainty}

Almost every business decision is made on incomplete evidence. This chapter answers three questions: how reliable is the evidence you have, is it worth paying for more, and how do you decide when the evidence is still not enough.

The conclusion can be given first. If a decision can be undone, make it soon, with a small trial. If it cannot be undone, first make sure that the company can bear the worst case.

## Starting facts

This chapter uses two facts: the future is uncertain, and resources are limited.

Because the future is uncertain, any decision may be wrong. Because resources are limited, you cannot wait until you are completely sure, and collecting evidence takes time and money too.

## Derivation

### Step 1: chance has a large effect on small samples

If you want to know how many customers of a certain kind have a certain problem, you cannot ask all of them. You can only ask some. Those you ask are called the sample.

Suppose the true share is 30% and you ask 10 people at random. Even if everyone answers truthfully, the result will be different each time:

| People out of 10 who have the problem | How likely |
| --- | --- |
| 0 or 1 | 15% |
| 2 to 4 | 70% |
| 5 or more | 15% |

In other words, there is a chance of about one in seven that you will see half of the people or more with the problem, and wrongly believe that this market is good. There is also a chance of one in seven that you will see almost nobody with the problem, and wrongly believe that you should give up. The real situation is exactly the same. The difference comes only from whom you happened to ask. This difference, caused by chance, is called sampling error.

### Step 2: show reliability as an interval

Since one result can come from different true shares, you should write down a range. The 95% confidence interval is the most common way to do so. It means: if you drew samples again and again in the same way and worked out an interval each time, about 95% of the intervals would contain the true share. The wider the interval, the less you know. All intervals in this chapter are calculated with the exact method (Clopper-Pearson); other methods give slightly different results.

For the same result of 40%, the interval differs a lot with the size of the sample:

| Result | 95% confidence interval | Width (percentage points) |
| --- | --- | --- |
| 4 out of 10 people | 12% to 74% | 62 |
| 16 out of 40 people | 25% to 57% | 32 |
| 40 out of 100 people | 30% to 50% | 20 |
| 160 out of 400 people | 35% to 45% | 10 |

```{figure}
//| figure: sample-interval
//| label: fig-sample-interval
//| fig-cap: "With the same share in the sample, the more people were asked, the narrower the range in which the true share may lie. The dots are the share found in the sample, the vertical lines the 95% confidence intervals. The slider changes the share found in the sample."
```

The table shows two things:

- **The width of the interval is roughly inversely proportional to the square root of the sample size**. It takes 4 times as many people to cut the interval to about half. The further you go, the more the same gain in precision costs
- **Not seeing something does not mean that it is not there**. If not one of 10 people has the problem, the true share may still be as high as about 31%

So the result from 10 people cannot be used to estimate a share in the market. But a small sample is useful for something else: finding out what situations exist. If three in ten customers share the same reason and you ask 10 people at random, the chance of meeting it at least once is 97%. If only one in ten customers has this reason, the chance of meeting it at least once is 65%. Common reasons show up quickly; rare ones may be missed.

### Step 3: a larger sample does not remove bias

Sampling error shrinks as the sample grows. Another kind of error does not. It is called bias: the way the evidence is collected pushes the result to one side. Two kinds are common.

- **Asking the wrong people**. If you ask only friends, only customers who have already bought, or only people who are willing to reply, you do not learn about your target customers. Asking 1,000 people is then just as wrong as asking 10, and only looks more convincing
- **Words that cost nothing**. Praising an idea costs nothing at all, so people who are being polite and people who really want to buy say the same things. An action costs time, reputation or money, and people who do not want the product usually do not take it. The more an action costs, the better it tells the two apart

| What the customer does | Strength of the evidence |
| --- | --- |
| Praises the idea | Almost none |
| Says they will buy later | Very weak |
| Describes what happened the last time they had the problem | Medium |
| Has already spent time or money on solving it | Fairly strong |
| Introduces the person who decides, provides real data, or pays | Strongest |

This order comes from practical experience with customer interviews. *The Mom Test* by Rob Fitzpatrick treats time, reputation and money as real commitments ([reading notes](https://www.ybrikman.com/blog/2023/03/29/the-mom-test/)). There are no exact values for it, but the reason holds for evidence of all kinds: what people do is more reliable than what they say.

### Step 4: evidence is worth something only if it can change the decision

Evidence costs money, so you have to ask what it is worth to know a little more. This first needs a way to compare different decisions.

The expected value is found by multiplying the amount of each result by its probability and adding up. It says how much you would get on average each time if you made the same decision many times over.

An example: a project takes an investment of 20,000 euros. The probability of success is 40%, and success brings back 60,000 euros. Failure brings back nothing.

- Go ahead directly: 40% × 60,000 − 20,000 = 4,000 euros
- Do not do it: 0 euros

By expected value it should be done, but there is a 60% chance of losing 20,000 euros.

Now suppose someone could tell you the result beforehand. If it is success, you go ahead and gain 40,000 euros. If it is failure, you do not, and lose nothing. The expected value becomes 40% × 40,000 = 16,000 euros, 12,000 euros more than going ahead directly. So for this project, even the best investigation is worth at most 12,000 euros.

A real trial is not that accurate. Suppose a small trial costs 2,000 euros. If the project is going to succeed, there is an 80% chance of a good trial result; if it is going to fail, there is still a 20% chance of a good result.

| Trial result | How likely | Probability of success then | Expected value of investing (€) | Decision |
| --- | --- | --- | --- | --- |
| Good | 44% | 73% | 23,636 | Go ahead |
| Bad | 56% | 14% | −11,429 | Do not |

A good result has two sources: projects that will succeed account for 40% × 80% = 32%, and projects that will fail for 60% × 20% = 12%, 44% together. Of these, 32 ÷ 44 = 73% will really succeed. The bad result is calculated in the same way.

If you run the trial first and then decide, the expected value is 44% × 23,636 − 2,000 = 8,400 euros, 4,400 euros more than going ahead directly.

The trial is worth doing because a bad result would make you stop. If you would go on whatever the result, the 2,000 euros are wasted. This gives a way to check: **before you start to collect evidence, write down which result would change your decision**. If you cannot, there is no need for the trial.

### Step 5: write down the standard before you see the result

If you set the standard afterwards, you can almost always find a reason that supports what you already think.

Why this is so can be calculated. Suppose something in fact has no effect, and you look at the results in 20 separate groups. Each group has a 5% chance of looking effective by accident, and the groups do not influence each other. The probability that at least one group looks effective is 1 − 0.95 to the power of 20, about 64%. If you talk only about that group, you take chance for a discovery.

So write down three things beforehand: which number you will look at, what value counts as success, and at what value you will stop.

### Step 6: a positive expected value may still mean no

Expected value suits decisions that can be repeated many times. But a company that runs out of money closes, and has no chance to wait for the average result to appear.

Suppose the company has 100,000 euros of cash and two projects in front of it:

| Project | Success | Failure | Expected value (€) |
| --- | --- | --- | --- |
| A | 80% chance of gaining 50,000 euros | 20% chance of losing 120,000 euros | 16,000 |
| B | 80% chance of gaining 8,000 euros | 20% chance of losing 12,000 euros | 4,000 |

A has the higher expected value, but its loss is larger than all of the cash, and one failure closes the company. If you make a decision like this five times in a row, the probability that nothing goes wrong all five times is only 33%. With B, the company can fail several times and still exist, and only then does the average result have a chance to appear.

So before you compare, there is one test to pass: if the worst case happens, can the company carry on? If it cannot, make the amount smaller, share the loss, or give up the project. If it can, go on to compare expected values.

The worst case has to be written down in actual numbers. When you are estimating a share, you can simply calculate again with the unfavorable end of the confidence interval.

### Step 7: whether a decision can be undone decides how much evidence it needs

Some decisions can be changed back if they are wrong, and all that is lost is the little time and money already spent. Others cannot be changed back, or only at great cost. How much evidence is needed depends on two things: how large the loss is if you are wrong, and whether the decision can be undone.

|  | Small loss | Large loss |
| --- | --- | --- |
| Can be undone | Just do it, see the result and change it | Do it on a small scale first, with the conditions for stopping set |
| Cannot be undone | Do one simple check, then decide | Collect more evidence, make sure you can bear the worst case, then decide |

For a small decision that can be undone, doing it once is the cheapest investigation. Collecting evidence for several weeks often costs more than getting it wrong.

For a large decision that cannot be undone, there is one more way: split it up. Sign a contract for three months first and one for five years afterwards; run a paid trial first and buy the whole year afterwards. Each step you split off gives you one more chance to see a result before you decide, and makes the most you can lose smaller.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | Effect on the decision |
| --- | --- |
| Sample size | The interval gets narrower, but more and more slowly. Bias stays the same |
| Loss from being wrong | Evidence is worth more, and more money can be spent on collecting it |
| Cost of collecting evidence | Stop collecting sooner |
| Cost of undoing | More evidence is needed, and splitting up the decision is worth more |
| The company’s cash | The worst case it can bear is larger, and it can choose more by expected value |
| How sure you already are of the result | New evidence is less likely to change the decision and is worth less |

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| The sample comes from target customers | The trial was run with friends, old customers or another industry | Run it with other people. A larger number does not correct the conclusion |
| Each person’s result is independent of the others | The people asked know each other, or all come from the same event | Find people through several different sources, and look at each source separately |
| Nothing changes while the evidence is collected | The market, the law or the season changes fast | Make the trial shorter, use only recent data, and repeat it at regular intervals |
| The probability of each result can be estimated | It has never happened before, and there are no data to go by | Do not calculate a single expected value. Write down several scenarios and check whether you can bear the worst |
| The loss can be expressed in money | It concerns people’s safety, breaking the law or losing your reputation | Rule out such options first, then compare the rest |

## Good and bad decisions, good and bad results

A well-founded decision can meet with a bad result, and a careless one can happen to succeed. Even after passing the trial, the project of step 4 still has a 27% chance of failing.

If you look only at the result, you take luck for judgment. To review a decision, look at what was known at the time, whether evidence that was easy to get was overlooked, and whether the worst case was checked first. This requires that the grounds be written down when the decision is made. How to do that is in [+@sec-p-rhythm].

## Links to the other principles

- **@sec-value**: the most a customer is willing to pay can only be estimated, and a payment is stronger evidence than a spoken yes
- **@sec-unit**: with very few customers, the share that leaves each month can only be estimated within a wide interval, and you have to calculate again with the unfavorable end
- **@sec-cash**: how large a loss you can bear depends on cash, not on the profit in the books
- **@sec-capital**: a valuation rests on assumptions about the future and should be given as a range

## Check yourself

1. In 10 interviews, 6 people said that they have the problem. Can you write “60% of customers have this problem”?
2. You surveyed 500 of your own existing customers, and 90% said they are satisfied. Does this show that customers in a new market will be satisfied too?
3. A project takes 10,000 euros. There is a 30% chance of getting back 50,000 euros, and otherwise nothing comes back. What is the expected value of going ahead directly? What is the most that even a perfectly accurate investigation is worth?
4. Someone suggests a two-week customer survey before deciding which headline to use on the website. What do you answer?
5. A contract has a 95% chance of gaining 20,000 euros and a 5% chance of having to pay 300,000 euros in damages. The company has 80,000 euros of cash. The expected value is positive. Can you sign?
6. At the end of a trial there is no effect overall, but someone notices that “customers contacted on Tuesday morning” gave very good results. What do you do with this?

### Answers

1. No. With 6 out of 10 people, the 95% confidence interval for the true share is about 26% to 88%. You can write “6 of 10 people interviewed have had it”, and say how they were found.
2. No. Existing customers are the ones who stayed. Those who were not satisfied may have left long ago, and they do not belong to the new market. No number of people, however large, corrects this bias.
3. Going ahead directly gives 30% × 50,000 − 10,000 = 5,000 euros. Knowing the result beforehand gives 30% × 40,000 = 12,000 euros. The difference of 7,000 euros is the most the investigation can be worth.
4. Just use one of them, see the result and change it. Changing a headline costs almost nothing and the loss from a wrong one is small, so a two-week survey costs more than getting it wrong.
5. Not on these terms. The expected value is 95% × 20,000 − 5% × 300,000 = 4,000 euros, but the worst case is larger than all of the cash, and the company would close. You can first try to get an upper limit on damages written into the contract, or buy insurance, and then judge again.
6. Treat it as a new guess, not as a conclusion. With many groups, there is always one that happens to look good. Write down the standard beforehand and then run a separate trial for Tuesday mornings.
