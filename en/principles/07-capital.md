---
status: done
synopsis: "Where money should go: the cost of capital, the return on invested capital and the value of a company, derived from opportunity cost and the time value of money. You will be able to judge whether an investment adds to the value of the company or takes away from it."
---
# Capital and Return {#sec-capital}

This chapter answers one question: where should the money a company has be put? The answer is, where the return is higher than what the money costs. What money costs is the return it could have brought in another use that was given up. When the return is lower than the cost, the company’s profit may still be rising while its value is falling. How to choose between a loan and selling shares is in [+@sec-p-financing].

## Starting facts

This chapter uses two facts: resources are limited, and people differ in what they know and what they want.

Money used in one place cannot be used in another. And the money often comes from others: lenders and shareholders each have plans of their own, and do not fully know what goes on in the company. So both ask for compensation when they hand over their money.

The whole chapter uses the same invented bakery as its example. It received 100,000 euros from its shareholders and borrowed 100,000 euros from a bank at 6% a year, so 200,000 euros are invested in all. Its operating profit is 30,000 euros a year. To keep things simple, tax has already been taken off this number, and interest is calculated separately.

## Derivation

### Step 1: the cost of money is the return given up

Suppose the bakery has another 100,000 euros of unused cash, which is not part of the 200,000 euros above. There are three uses for it:

| Use | What it brings per year | How sure |
| --- | --- | --- |
| Repay the loan | Saves 6,000 euros of interest, 6% | Certain |
| Invest in another bakery in a similar situation | 10,000 euros on average, 10% | Some years good, some bad |
| Add a production line of its own | Still to be calculated | Some years good, some bad |

Whoever chooses the third gives up the benefit of the first two. The return on the best of the choices given up is called the opportunity cost.

Compare with a choice that has a similar risk. A production line may make or lose money. In this it is like investing in another bakery, and unlike repaying the loan. The 6% saved by repaying the loan is certain, and most people prefer a certain 6% to an investment that brings 6% on average and may lose money. So the production line has to be compared with 10%: it is worth doing only if it brings at least 10%. This minimum is called the cost of capital.

One thing follows from this: **your own money has a cost too**. No interest bill comes for the money an owner puts into the company, but it could have been used elsewhere.

### Step 2: turn later money into today’s money

[+@sec-cash] showed that money that arrives later is worth less. It looked at only 60 days. Over a longer time, the return of each year earns a return as well.

If 100 euros today grow by 10% a year, they are 110 euros after one year, 121 euros after two years, and 100 times 1.1 to the power of n after n years. The other way round, an amount C received after n years has to be divided by the same factor before it can be compared with money today:

$$
\text{present value} = \frac{C}{(1+r)^n}
$$

Here r is the cost of capital. The number this gives is called the present value, and the calculation is called discounting. This is what 100 euros received after n years are worth today:

| Years until it is received | 5% a year | 10% a year | 20% a year |
| --- | --- | --- | --- |
| 1 | 95.2 | 90.9 | 83.3 |
| 5 | 78.4 | 62.1 | 40.2 |
| 10 | 61.4 | 38.6 | 16.2 |
| 20 | 37.7 | 14.9 | 2.6 |

```{figure}
//| figure: discounting
//| label: fig-discounting
//| fig-cap: "What 100 euros received later are worth today. The longer the wait and the higher the return required, the lower the value today. The dots mark the number of years chosen with the slider."
```

When the cost of capital is high, money that arrives after ten years is worth almost nothing today. So a company with high risk and expensive money should first do the things that pay back quickly.

### Step 3: is a project worth doing

The production line costs 100,000 euros, can be used for five years, and brings in 28,000 euros of cash at the end of each year, also after tax. After five years the equipment has no value left.

Simply added up, 140,000 euros come back over five years, and it looks like a gain of 40,000 euros. But this money arrives in different years and first has to be turned into present value. At 10%:

| End of year | Received (€) | Present value (€) |
| --- | --- | --- |
| 1 | 28,000 | 25,455 |
| 2 | 28,000 | 23,140 |
| 3 | 28,000 | 21,037 |
| 4 | 28,000 | 19,124 |
| 5 | 28,000 | 17,386 |
| Total | 140,000 | 106,142 |

The total present value minus what is invested today is called the net present value: 106,142 − 100,000 = 6,142 euros. It is greater than zero, which means that the project is better than putting the money elsewhere at 10%, and the extra is worth 6,142 euros today. So the project should be done.

With a different cost of capital, the same project leads to a different conclusion:

| Cost of capital | Net present value (€) | Decision |
| --- | --- | --- |
| 6% | 17,946 | Do it |
| 10% | 6,142 | Do it |
| 12% | 934 | Almost no difference |
| 15% | −6,140 | Do not do it |

The rate at which the net present value is exactly zero is about 12.4% and is called the internal rate of return. It can be understood as the project’s own return per year, and the project is worth doing when it is higher than the cost of capital.

Suppose the owner has already paid 8,000 euros for the design of this production line and cannot get it back. Should this money be counted? No. It is spent whether the project is done or not, so it is not part of the difference between the two choices. Money that has been spent and cannot be recovered is called sunk cost. The decision looks only at what will come in and go out from now on.

### Step 4: whoever provides the money carries the risk

A company’s money has two sources. Lenders lend money and agree on interest and a date of repayment; this kind of claim is called debt. Shareholders put money in and receive a part of the company; this kind of claim is called equity.

|  | Lenders | Shareholders |
| --- | --- | --- |
| What they get | The agreed interest and the principal | What is left after everyone else has been paid |
| Order | Paid first | Paid last |
| When the company earns a lot | Still the agreed amount | Everything above it |
| When the company makes a loss | Must still be paid on time | May get nothing |
| Say in the business | By contract, for example the right to see accounts | Vote, choose the managers |

Now look at the bakery in three kinds of years. One column assumes that all 200,000 euros came from shareholders. The other is the present situation, in which shareholders put in half and the other half is a loan with 6,000 euros of interest a year:

| Year | Operating profit (€) | All money from shareholders | Half of it a loan |
| --- | --- | --- | --- |
| Good | 50,000 | 25% | 44% |
| Average | 30,000 | 15% | 24% |
| Bad | −10,000 | −5% | −16% |

In an average year, (30,000 − 6,000) ÷ 100,000 = 24%. Borrowing enlarges the return in good years and also enlarges the loss in bad ones. The lenders are owed 6,000 euros in all three kinds of years, and all of the change falls on the shareholders. This effect is called financial leverage. It is the same as the effect of fixed cost in [+@sec-fixed], because interest is a fixed payment too.

So shareholders require a higher return than lenders, and the more the company borrows, the more they require. Suppose there is a similar company whose shareholders require 10% when it has no debt. If half of the company’s value comes from loans at 6%, what the shareholders require rises to about 14%. The average cost of all its money is:

50% × 6% + 50% × 14% = 10%

The average has not changed. Half here means half of what the company is worth now, not half of the amount first put in. Step 6 will show that the bakery is worth 300,000 euros. The loan is one third of that, its shareholders require about 12%, and the average is still 10%.

In 1958 the economists Modigliani and Miller proved that in an ideal market without taxes, without losses from bankruptcy and with the same information for everyone, the value of a company does not depend on how much it borrows ([paper](https://www.aeaweb.org/aer/top20/48.3.261-297.pdf)). How much money the business brings in is decided by the business. How it is divided between lenders and shareholders does not change the total.

The use of this result is that it tells us where to look for a difference. In reality, the advantages and drawbacks of borrowing all come from places where the ideal conditions do not hold:

- **Tax**. In many countries interest can be deducted before tax is calculated and dividends cannot, so borrowing saves some tax
- **The damage of not being able to pay**. Interest and principal have to be paid when they are due. If the company cannot pay, it may have to close, customers and employees leave, and assets have to be sold cheaply
- **Information**. Lenders and new shareholders know the company less well than the owner does. They ask for a higher return or for collateral, or simply refuse
- **Interests**. When the company is close to being unable to pay, its shareholders may be willing to take a big gamble, because a win is theirs and a loss falls on the lenders. Lenders expect this, and limit in the contract beforehand what the company may do. This problem is discussed in [+@sec-incentives]

So it is wrong to say that “the loan costs only 6% and the project returns 8%, so it is worth doing”. The company can borrow at 6% because the shareholders’ 100,000 euros shield the lenders from losses. The risk of the project is still there, and the shareholders carry it. The project has to be compared with its own cost of capital of 10%, not with the interest rate on the loan.

### Step 5: does the company earn enough with this money

Applying the idea of step 3 to the whole company gives a measure that can be calculated every year:

return on invested capital = operating profit after tax ÷ invested capital

Invested capital is the money that requires a return: what shareholders have put in and left in the company, plus loans that bear interest. Payables and payments received in advance from customers bear no interest and are not counted. Operating profit has to be taken before interest, because the denominator includes the lenders’ money, and interest is the return paid to them.

The bakery’s return on invested capital is 30,000 ÷ 200,000 = 15%, higher than its cost of capital of 10%. At 10%, this money costs 20,000 euros a year, and the company earned 10,000 euros more than that. This is the value it really added for its shareholders.

Now look at expansion. Suppose the bakery opens a second shop, invests another 100,000 euros, and gets 6,000 euros of operating profit after tax from it every year:

|  | Before the opening | Second shop | After the opening |
| --- | --- | --- | --- |
| Invested capital (€) | 200,000 | 100,000 | 300,000 |
| Operating profit after tax (€) | 30,000 | 6,000 | 36,000 |
| Return on invested capital | 15% | 6% | 12% |
| Earned beyond the cost of capital (€) | 10,000 | −4,000 | 6,000 |

Profit rises from 30,000 euros to 36,000 euros, and the return of the whole company, 12%, is also above 10%. By these two numbers alone, the expansion is a success. But the second shop earns 4,000 euros a year less than its money costs, and the shareholders are worse off.

There are two lessons here:

- **When the return is below the cost of capital, growth reduces value**. A rise in profit does not show that an expansion was right; you also have to look at how much more money it used
- **Look at the return on the added part**. An average lets the good results of the old business hide the problems of the new one

It is not easy to earn more than the cost of capital. Damodaran of New York University estimates by his own method that only 28% of listed companies worldwide do so ([notes on the 2026 data](https://aswathdamodaran.substack.com/p/data-update-6-for-2026-in-search)). The reason is in [+@sec-competition]: high returns attract competitors.

### Step 6: what a company is worth depends on its future cash

What a company does for its shareholders is to bring in money in the future. So its value is also found by discounting, only without a final year.

Suppose the bakery has an operating profit after tax of 30,000 euros every year, and depreciation is just enough to replace old equipment, so that all of the profit can be paid out to those who provided the money, forever and without change. Discount at 10% and add up the present values of all years. The numbers in this series get smaller and smaller, and their sum is exactly:

value = cash per year ÷ cost of capital = 30,000 ÷ 10% = 300,000 euros

This can be checked the other way around: 300,000 euros invested elsewhere at 10% also bring 30,000 euros a year. The two are equally good, so they are worth the same.

The company has 200,000 euros invested and is worth 300,000 euros, because its return of 15% is higher than 10%. If the return were exactly 10%, it would be worth only the money put in.

Now add growth. For profit to grow by 2% a year, part of the money has to be kept and invested again. How much depends on the return on new investment. At a return of 15%, earning 600 euros more takes 600 ÷ 15% = 4,000 euros of investment, and only the other 26,000 euros can be paid out. When the cash per year grows at rate g, the sum of the series is:

$$
\text{value} = \frac{\text{cash that can be paid out in the first year}}{r - g}
$$

| Return on new investment | Kept and reinvested (€) | Can be paid out (€) | Value (€) |
| --- | --- | --- | --- |
| No growth | 0 | 30,000 | 300,000 |
| 15% | 4,000 | 26,000 | 325,000 |
| 10% | 6,000 | 24,000 | 300,000 |
| 6% | 10,000 | 20,000 | 250,000 |

The last three rows all grow by 2% a year. When the return on new investment equals the cost of capital, growth adds no value at all. When it is lower, growth makes the company worth 50,000 euros less. This is the same reasoning as with the second shop.

The formula does not contain what was spent in the past. If 500,000 euros were spent on developing a product and it brings in no cash in the future, it is worth nothing.

### Step 7: a valuation should be a range

The 300,000 euros above look precise, but they rest on two guesses: the cost of capital and the growth rate. Changing each by only a few percentage points gives the results below. The return on new investment is still taken as 15%:

| Cost of capital | No growth (€) | Growth of 2% a year (€) | Growth of 3% a year (€) |
| --- | --- | --- | --- |
| 8% | 375,000 | 433,333 | 480,000 |
| 10% | 300,000 | 325,000 | 342,857 |
| 12% | 250,000 | 260,000 | 266,667 |

The highest value is almost twice the lowest, and the assumptions behind every cell are reasonable. So a valuation should be written as a range, with a note of what each number is based on. Anyone who gives a single number has hidden the assumptions.

Three more things make the range wider:

- **The company may close**. The calculation above assumes that the bakery goes on forever. Suppose there is an 8% chance each year that it closes. Discounted at 10% and without growth, its value falls to about 153,000 euros, only half. The calculation is the same as for customers who leave in [+@sec-unit]: the chance of closing works like a higher cost of capital. Small companies in particular have to take this into account
- **Debt has to be taken off first**. The 300,000 euros are the value of the whole company. Of these, 100,000 euros belong to the lenders, and the shareholders get about 200,000 euros. When the valuation of the whole company goes from 250,000 euros to 480,000 euros, the shareholders’ part goes from 150,000 euros to 380,000 euros, a larger change
- **Everyone has different numbers**. A buyer who can sell your product through their own sales network will estimate more cash than you do. The same company has a different value for different people, and that is why some buy and others sell

In actual negotiations people often use a multiple, such as “worth 10 times profit”. 300,000 ÷ 30,000 is exactly 10 times, which equals 1 ÷ 10%. A multiple squeezes the cost of capital, growth and risk into one number. That makes comparison easy, but the assumptions have not gone away. If you borrow another company’s multiple, you also borrow its growth and its risk.

## What happens when a quantity changes

Each row changes one quantity and leaves the others as they are.

| Quantity that rises | Net present value of a project | Value of the company |
| --- | --- | --- |
| Cash brought in per year | rises | rises |
| Years of waiting for the money | falls | falls |
| Cost of capital | falls | falls, most of all for companies that depend on growth far in the future |
| Growth rate | not applicable | rises when the return on new investment is above the cost of capital, falls when it is below |
| Chance of closing | falls | falls |
| Share of borrowed money | unchanged in an ideal market | unchanged in an ideal market, with more risk for shareholders |
| Money already spent | unchanged | unchanged |

## Where it holds

| Assumption | When it does not hold | What to do instead |
| --- | --- | --- |
| Future cash can be estimated | New products, new markets, no past data | Write down a good, a middle and a bad case and calculate each; do not give a single number |
| Something with a similar risk can be found for comparison | A small company has no market price | Calculate with several different costs of capital and see whether the conclusion changes |
| It is done now or never | You can wait for new information and then decide | Compare doing it now with doing it a year later. If it can be done in steps, take a small step first |
| If the project is worth doing, the money for it can be had | Lenders refuse, or the company has little cash | First see whether the cash lasts until the money comes back, then look at the net present value |
| The growth rate is below the cost of capital and can last forever | The company is in a period of very fast growth | Write down the cash of the first years one by one, and use the formula only once growth has slowed |
| The average result means something | A single failure would close the company | First make sure that you can bear the worst case, see [+@sec-uncertainty] |

There is no generally accepted way to calculate the cost of capital of a small company. Shareholders of a listed company can sell at any time, and can hold several hundred companies at once. The owner of a small company can do neither, and often has everything they own in one company, so the return they require should be higher. How much higher, no reliable data can tell. You have to set it yourself and write down your reasons.

The third row is also supported by research. McDonald and Siegel studied investments that cannot be undone and whose outlook is uncertain. They found that it is wrong to go ahead as soon as the benefit is larger than the cost. Under conditions they consider reasonable, it may be worth investing only when the benefit is twice the cost ([abstract of the 1982 working paper](https://www.nber.org/papers/w1019)). This theory does not take into account that a rival may get there first while you wait.

## Links to the other principles

- **@sec-competition**: the normal return is the cost of capital, and a return that stays above it for long needs something that others find hard to copy
- **@sec-unit**: winning a customer is an investment too. When customers stay for many years, later gross margin has to be turned into present value before it is compared with the cost of a new customer
- **@sec-fixed**: fixed cost and interest both enlarge changes in revenue. A company with a lot of both is in the most danger
- **@sec-accounting**: invested capital and operating profit come from the statements. If the accounting methods differ, returns cannot be compared directly
- **@sec-cash**: a project with a positive net present value can also use up the cash before the money comes back
- **@sec-incentives**: lenders and shareholders cannot see inside the company, so they ask for collateral, accounts and voting rights

## Check yourself

1. A feature has already cost 30,000 euros and needs another 10,000 euros to be finished. Once finished, it brings in 3,000 euros of cash a year for five years. The cost of capital is 10%. Should it be finished?
2. How much are 50,000 euros received in ten years worth today, at 8% a year?
3. Someone says: “The bank lends at 5% and this project returns 7% on average, so we should borrow and do it.” What is wrong?
4. A company has 300,000 euros of invested capital and an operating profit after tax of 45,000 euros. It plans to invest another 250,000 euros and earn 20,000 euros more a year. The cost of capital is 10%. What is the return before and after the investment? Should it invest?
5. A company has assets of 100,000 euros, of which 80,000 euros are borrowed at 6%. In one year it makes an operating loss of 5,000 euros. What is the shareholders’ return? What would it be without the loan?
6. Two people value the same company, one at 250,000 euros and the other at 480,000 euros. Can you say that one of them made a mistake?

### Answers

1. Yes. The 30,000 euros are sunk cost and are not counted. The present value of the next five years is 11,372 euros, more than the 10,000 euros still to be spent. If you had to start again at a cost of 40,000 euros, it should not be done, but the only decision now is about the part that is left.
2. About 23,160 euros. 50,000 ÷ 1.08 to the power of 10.
3. The shareholders carry the risk of the project, and 5% is only what lenders require when they are protected. Compare with the return on an investment of similar risk. If that is 10%, the project should not be done.
4. 15% before, and 65,000 ÷ 550,000 = 11.8% after. The added part returns only 8%, less than 10%, so it should not invest. What the company earns beyond the cost of capital would fall from 15,000 euros to 10,000 euros a year.
5. With the loan, the loss of 5,000 euros plus 4,800 euros of interest makes −9,800 euros. Divided by the shareholders’ 20,000 euros, that is −49%. Without the loan it is −5%.
6. No. A few percentage points of difference in the cost of capital and in the growth rate are enough to give these two numbers. Ask both to write down their assumptions, and then discuss which assumptions are better founded.
