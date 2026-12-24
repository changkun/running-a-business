---
status: done
---
# 前言 {#sec-preface}

设想一家卖订阅软件的小公司。它有 100 个客户，每个客户每月付 100 欧，流失不算快，每个客户带来的钱也超过当初找到他的费用。按这些数字看，多找客户总是对的。可是照这样做下去，公司会在第七个月付不出工资。

问题出在哪里？每个客户是否赚钱，全部客户能否付清固定成本，银行里的钱能否撑到那一天，是三个不同的问题。它们各有各的算法，答对一个，不等于答对另外两个。[+@sec-c-subscription]会把这家公司逐月算一遍。

本书教企业 owner 用少数原理判断这类问题，再把判断变成做法。owner 指拥有并经营公司的人，他常常同时是股东、管理者和第一位销售。读这本书不需要财务背景，用到的词都在[+@sec-basics]里解释。

## 三卷的分工 {#sec-pr-volumes}

全书分三卷，每一卷回答一种问题。

| 卷 | 回答的问题 | 写什么 |
| --- | --- | --- |
| [@sec-part-principles] | 为什么是这样 | 从五个事实出发的推导、公式和适用条件 |
| [@sec-part-practice] | 怎么做，条件变了怎么改 | 步骤、模板、判断标准和常见错误 |
| [@sec-part-cases] | 这家公司发生了什么 | 背景、数字、决定、结果，以及不能推广的部分 |

原理很少变化，所以那一卷不谈各国规则，也不讲公司故事。规则和做法会变，放在第二卷，时效性强的地方写明日期。每一类章节单独编号，例如原理 3、实践 10、迁移 7、案例 1。

## 怎样读 {#sec-pr-how}

内容按卷写，学习最好按主题走。每次选一个主题，依次读原理、实践和案例，再用自己的数字做一遍。只按卷的顺序读，会先读完全部理论才开始动手。

| 轮次 | 主题 | 原理 | 实践与迁移 | 案例 |
| --- | --- | --- | --- | --- |
| 1 | 找到第一批客户 | @sec-value、@sec-uncertainty | @sec-p-positioning、@sec-p-sales | @sec-c-documents |
| 2 | 判断每个客户是否赚钱 | @sec-unit | @sec-p-pricing、@sec-p-retention、@sec-p-unit | @sec-c-subscription、@sec-c-saizeriya |
| 3 | 判断现金能撑多久 | @sec-fixed、@sec-cash | @sec-p-cash、@sec-p-budget | @sec-c-subscription、@sec-c-northvolt、@sec-c-pittards |
| 4 | 读懂自己和别人的报表 | @sec-basics、@sec-accounting | @sec-p-books、@sec-p-reports | @sec-c-anthropic、@sec-c-costco |
| 5 | 让别人一起工作 | @sec-incentives | @sec-p-contracts、@sec-p-hiring、@sec-p-delegation、@sec-p-partners | @sec-c-plausible、@sec-c-wirecard、@sec-c-dominos |
| 6 | 进入另一个国家 | @sec-value、@sec-competition | @sec-t-method、@sec-t-markets，再读对应地区 | @sec-c-germany-sweden |
| 7 | 扩大规模和分配资金 | @sec-capital | @sec-p-financing、@sec-t-midsize、@sec-t-large | @sec-c-northvolt、@sec-c-plausible、@sec-c-topglove |

还没有客户的读者从第 1 轮开始。获客成本和流失率要有客户才能计算。正准备开办公司的读者，先查[+@sec-p-form]；有合伙人的，再查[+@sec-p-partners]。这两件事定下以后再改，代价很高。

## 怎样用 {#sec-pr-use}

- **先算再看答案**：练习和讨论题都附参考答案。先写下自己的数字和决定，再对照
- **换上自己的数字**：实践各章末尾有空表。[+@sec-p-unit]和[+@sec-c-subscription]里的图可以拖动滑块，直接看到数字改变后的结果
- **分清虚构和真实**：两个贯穿全书的例子是虚构的，一个是上面的订阅软件公司，一个是帮会计事务所收集单据的软件。它们的数字用来练习计算，不能当作行业标准。真实公司的数字都附有出处
- **分清经验值和规则**：“生命周期价值至少是获客成本的 3 倍”这类说法是经验值，书里会写明它的依据有多强

书中的货币除另有说明外都是欧元。法律、税务和会计规则因国家而异，也会修改。书里写明的国家和日期之外，不要照搬；重要的合同、申报和用人决定，请当地的律师或税务顾问确认。
