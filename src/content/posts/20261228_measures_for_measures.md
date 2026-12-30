---
title: "Nostalgia, citations, and the h-index"
date: 2026-12-28 09:00:00
slug: "measures-for-measures"
status: publish
author: "sunelehmann"
categories: ["Misc"]
ai_assisted: false
math: true
bundle: "measures-for-measures"
---

<p style="font-family: var(--sans); font-size: 0.85rem; color: var(--fg-muted);">Code and supplementary information: <a href="https://github.com/suneman/measures-for-measures-revisited">github.com/suneman/measures-for-measures-revisited</a>. Data: <a href="https://doi.org/10.5281/zenodo.25790092">doi.org/10.5281/zenodo.25790092</a>.</p>

## TL;DR

In this post I use beautiful visualizations to explain a fantastic way of evaluating measures of scientific excellence. I also show that the $h$-index isn't a very good way of evaluating how good an individual scientist is. 

## A midnight idea

On the 22nd of December, as I was falling asleep, I had an idea related to a paper I wrote 20 years ago.[^1] That idea sparked a flurry of new ideas and results, and this post is the first of those ideas to see the light of day.

My goal today is to take the ideas from back then, explain them as crisply as I can (they deserve a bit more love than they got back in the day) with new data and a methodological update. Along the way, and with considerable drama, I'll also settle a score (spoiler: I'm going to get into it with Jorge Hirsch, and persuade you that the $h$-index is not a good measure of academic performance).   

The paper we'll be talking about is called "Measures for measures" [1], it was published in *Nature*, and it basically established my academic career. It's cowritten with two mentors, Andrew Jackson and Benny Lautrup. And there's no way the paper would have existed without them. In many ways it's through working on this material with those two amazing researchers that I became the scientist that I am today.

## The problem

The main output from scientists is *papers*. Across a career, a scientist will produce lots of papers. 

A key way of evaluating the quality of a paper is through *citations*. Citations are a count of how often a certain paper has been cited by other papers. Therefore, citations are a pretty good (although flawed[^2]) way of measuring the impact of a paper. 

But even though citations are an OK way of measuring the impact of individual papers, **it is not at all clear how to use the citations from a scientist's list of papers to evaluate the impact of that scientist!**

To understand why this isn't trivial, we have to understand one important thing about citations: Most papers are rarely cited, but once in a blue moon most people get a "hit" that does remarkably better than everything else they ever wrote. That property makes it difficult to summarize someone's citations. 

Should the measure be the biggest hit? But then what about folks whose hit hasn't arrived yet? Should we use the average, like we do for most lists of numbers? In this case, a hit can pull the average way up, so it ends up describing nothing in the list: still far below the hit but well above the typical paper.

## A game to illustrate this point

I want you to get a feel for how hard this is, so I've put together a game to demonstrate the issue.

Imagine lining up all the physicists in a field by how often their papers are cited on average, and cutting the line into ten equal groups. The official name for those groups is *deciles*. Decile 1 is the bottom 10% and Decile 10 is the top 10%.

In the game below, I visualize the citations from a real physicist. Every "flower" is a paper, and every dot is a citation. We start from their first paper and gradually reveal more. Feel free to show as many papers as you like, and then guess which decile the person belongs to.

<div class="mfm"><div id="fig-game"></div></div>

If you found the game to be difficult, it's not an accident. Even a computer with optimal strategy only gets it right 19 percent of the time after three papers. After ten papers it's 27 percent, and after 50 papers it still only gets it right just under half the time.

I hope I've now convinced you that it's hard to summarize citation records!

And that's why this research is important. In spite of the difficulty, we *use citations to categorize others all the time without much reflection*: When we hire people, when we hand out grants (and when we google each other).

## A clever way to tell which measures actually work!

Now we're ready for the insight from the 2006 paper: We actually don't need to agree on what a good summary should be. 

Instead, we simply ask that a measure *does something*. If a summary number of the citation record tells you anything about scientists, then scientists with different numbers should have different citation records. 

So step one is to sort people. Here, I've grabbed brand new data on 3,086 theoretical high-energy physicists with at least 25 papers each.[^3] 

As above, we simply line them up according to the measure we're interested in, and cut the line into deciles. (In the game, I divided them into deciles based on their mean citations, but we can use any measure.)

Then we look at the papers in each group. 

To build intuition, let's compare two measures. 

- One that we know is useless: let's take the *first letter of people's last name*.  
- A measure that might actually work: the *average number of citations per paper*.

In the figure below I show a panel per decile, and each panel has two curves. One is for the groups you get when you sort by last name, and the other is for the ones you get when you sort by average. Both show the same thing: the probability that a paper gets a certain number of citations.

<div class="mfm"><div id="fig-curves"></div></div>

The surname curve is the same in every panel, more or less. The other curve is different across the deciles. It starts out steeper than the surname curve (lots of papers that nobody cites, not a lot of highly cited papers), then the two approximately match up somewhere around the middle, and in the last panels it's flatter (fewer duds, lots of hits).

It's easiest to see what's going on if we zoom in on the two ends.

<div class="mfm"><div id="fig-extremes"></div></div>

In the lowest decile, 82 percent of papers get eight citations or fewer in their first five years. In the highest decile it's just 12 percent. If you sort by surname, you get nothing like that.[^4]

So a good measure ensures that the 10 curves are different. A bad one cannot separate scientists in a way that creates consistently different distributions.

## Bayes: Connecting back to individual scientists

The next move is the kind of beautiful insight that makes the angels sing. And I didn't come up with it. Andy Jackson did. I still remember sitting at the Niels Bohr Institute watching him write this on the board thinking "I could never do anything like that ... but I'm happy to be part of this" (I still feel like that, but now it's my students who give me that feeling).

What Andy realized is that 

1) Once we have the curves for each decile we can calculate the following: *How likely is it that my citation record $\{c_1, c_2, \ldots, c_n\}$ was drawn from decile $g$'s distribution of citations $P(c|g)$*.
2) If we know how likely it is that a citation record was drawn from decile $g$'s distribution of citations, we can use Bayes' theorem to estimate how likely it is that a scientist was drawing their papers from each of the deciles, or expressed mathematically $P(g|\{c_1, c_2, \ldots, c_n\})$.[^5]

Here's what that looks like for a single scientist. This is a real physicist, who's in decile 8 when we rank by average citations. Before we've seen any papers, we have no idea, so all ten bars are the same height. Then the papers come in, in the order they were written. The slider shows $n$, the number of papers we include in the estimation.

<div class="mfm"><div id="fig-author"></div></div>

I love this animation. It's basically what I wish I could have made back in 2006. It's so clear that as the data accumulates (more papers arrive), our estimate of the right decile gets better (it is even wrong about the decile for a while, then gets it right).

For the reasons we discussed above, it takes time. The game is hard. After 20 papers, the estimated probability of the right decile is just 20%. After 50 it's still only 37%, with the adjacent decile most likely. Even after 100 papers, we are still at 84%. And it's worse than that. I actually cheated a bit and picked a clear case. For a typical physicist with this many papers, the number is more like 66%.

## Measures for measures

Now we're ready to understand how this can be used to figure out which measures are good and which are bad.

Take a look at the small charts at the top. Each one is a different measure, with its own ten groups. The figure actually analyzes five different measures

- **Papers per year**. I include that measure because we often judge physicists by productivity. As you can see when you study it, this is not an informative way of splitting scientists into groups. (Doesn't say much about the actual quality of papers). 
- $h$-**index**. This is a measure introduced by Jorge Hirsch [3]. Your $h$-index is the largest number $h$ for which you have $h$ papers with at least $h$ citations each. So if your $h$-index is 20, you have 20 papers that have each been cited 20 times or more. The idea is to capture a tradeoff between productivity and quality. If you produce a lot of papers and do so quickly, your score will increase. As I will discuss at length below, this is also not a great way to summarize a full citation record. 
- **Best paper**. I noted before that scientists tend to produce highly cited papers once in a blue moon. Those papers are often what makes us known to our peers. It would be perfectly reasonable to argue that each of us should be evaluated by our best performing paper, so I include that measure as well.[^6] 
- **Median**. The median is an obvious candidate for a good measure of citations. It's not impacted by the (rare) hit-papers, but instead measures the typical paper an author tends to write. 
- **Average**. The average is also great, but *a priori*, we'd assume that it's less good than the median because it will be impacted by the capricious hit-papers. 

When we look at how the measures perform, the average is best for this person. The median is great too. The best paper doesn't manage to get the right decile, but almost gets it right. The $h$-index does not do well: it is very certain that the author is from the 9th decile, but wrong - it only assigns 4% probability to the correct (10th) decile. Papers per year is also way off. 

## Using data from all scientists to evaluate measures

We can do a calculation like the one above for every single physicist in our dataset, and for any measure that we care to test. 

When we combine that information across all the scientists, we can use it to understand the measures themselves. The idea is that if a measure is any good, then given a long list of papers, we should be able to guess which decile a scientist's citation record comes from - as was the case with the median and average above. 

To combine the information, we pick a measure, then we take all the authors from Decile 1[^7], and look at all the estimated probabilities for those authors. We can combine them by just taking the average bin-by-bin. Then we take all the authors from Decile 2 and do the same thing.

We do that for all the deciles. Written up formally, we have

$$
T_{rg} = \frac{1}{|A_r|} \sum_{a \in A_r} P(g \mid \text{papers by } a),
$$

where $A_r$ is everyone that the measure put in decile $r$. The row $r$ is the assignment from the measure, and column $g$ is what we estimated using the Bayesian method. If the measure is perfect, all 100 tiles land on the diagonal. If a measure is useless, people get smeared out across the whole row.

<div class="mfm"><div id="fig-squares"></div></div>

To summarize the matrices into a single number, we simply look at how much probability mass landed on the diagonal (on average): out of 100 physicists, how many end up in the decile they came from?[^8]

I opened the figure on *average citations*. Turns out that's the best measure overall. I start with the average just to show you what a measure that works looks like. 

To understand the other measures, start with *surname*. Here, only about ten out of 100 end up back in the same decile. That's what you'd get if you assigned folks to groups at random, so the test works: a useless measure fails. 

Now, let's look at the ones actually in use.

- **Papers per year** gets an average of 14% on the diagonal. That's barely better than sorting by last name. To be fair, the test only looks at *how* papers are cited, not at how many there are, so there's no reward for being productive. But it does tell us that knowing how many papers someone writes says almost nothing about how well they're cited.
- **The** $h$-**index** gets an average of 29% along the diagonal.
- **Your best paper** scores 41%. That's based on a single paper! And it beats the $h$-index.
- **The median and the average** get 53% and 55% respectively. Basically a tie. And when they miss, they rarely miss by much. With the average, 92 out of 100 end up in the right place or in neighboring deciles.

And yay for reproducibility! That's the same ranking that we found back then [1, 2], on fresh data.

(And a teaser for one of the next posts: A part of citation success arises because some topics are simply more popular than others, and that matters too. If I only compare papers from the same year *and* the same topic, every measure gets worse. But the order stays the same.)

## Answering Hirsch's criticism

And now it gets personal. After getting that piece in *Nature*, I decided it was time to get out of the scientometrics/bibliometrics business before getting pigeonholed/typecast as someone who could only do that kind of research. I wanted to be a *Network Scientist* not a librarian. (And this was well before my later mentor László Barabási would re-invent the field as the "Science of Success" and make it cool [4].)

That means I stopped working on the topic and stopped reading papers on the topic. Huge mistake!

In getting back into this material, I realized that in 2007 Jorge Hirsch, the inventor of the $h$-index, responded to our work in *PNAS* [5]. And not only that, he wrote the following

> *Bornmann and Daniel (7) echo their conclusions and state that the Lehmann et al. (2, 3) study 
> "raises some doubt as to the accuracy of the ($h$) index for measuring scientific performance,"
> that ‘‘the mean, median, and maximum numbers of citations are reliable and permit accurate 
> measures of scientific performance," and, instead, that "the h index is shown to lack 
> the necessary accuracy and precision to be useful."*
>
> **We argue that these conclusions are deeply flawed**. *Our results
> here have shown that the h index is a far better predictor of future
> scientific achievement than the mean number of citations per
> paper (...)* (my emphasis)

Gasp. I am shocked. How dare he! "Deeply flawed", hrumpf. (Maybe even imagine me doing a [spit-take](https://en.wikipedia.org/wiki/Spit-take) with a carefully prepared cup of tea as I am reading the paper, for full effect). 

And not only that, I am deeply troubled that I totally missed out on a genuine scientific dispute (maybe even feud-level). Seriously, I should really read more papers!

Anyway, here's my response (with only 19 years of delay). Hopefully Hirsch will see this, so we can get back into it.

Reading the 2007 paper in good faith, Hirsch's point was that a good measure should predict *future* achievement. He took 50 condensed matter physicists, measured them after 12 years, and then looked at the next 12. The $h$-index predicted how many citations people would get for their later papers (a correlation of 0.60). The average didn't do well (0.21). For the average, he wrote, "past performance is not predictive of future performance".

I've repeated his test with 523 theorists who started out at the same time as his physicists. Here's what I found.

Hirsch is right about his own question! Oh no. 

I get a correlation of 0.61 for the $h$-index, which is almost exactly his number. The average does a lot worse (0.34).

---

But not to worry, dear reader. I have a theory about what's going on. I think the prediction Hirsch sets up is mostly about productivity.

To test it, I suggest a new measure. And let's (humbly) call it the $s$-index. The $s$-index simply counts people's papers. If you've written 10 papers, you have an $s$-index of 10 and so on.

If we do Hirsch's math on the $s$-index, we find a correlation of 0.60. Conclusion: *The $s$-index is as good as the $h$-index*.

In fairness, Hirsch tried counting papers too, although he didn't call it the $s$-index. Among his 50 physicists, the $h$-index won, 0.60 to 0.46. But with only 50 people, randomness plays a big role. When I pick 50 individuals at random from my 523 scientists, the winner is basically a coin flip!

So people who write a lot tend to keep writing a lot (that correlation is 0.72), and more papers collect more citations in total. The prediction question that Hirsch sets up rewards productivity, and the average does poorly because it deliberately ignores productivity. 

(I'm going on and on about this because I've thought a lot about predicting scientific success. Those thoughts are coming out in a later post in this series. In fact, that was the first midnight idea.)

Finally, just for the record, I don't agree with Hirsch that the average isn't predictive. My guess is that his dataset was just too small. 

If I check (in my dataset) whether people with a high average go on to have a high average, the correlation is 0.44. And if I only include people who kept publishing, it's 0.59. The corresponding number reported by Hirsch is 0.23. I don't think Hirsch did anything wrong, 50 people is simply a small sample. When I pick 50 researchers at random from my full set of 523 scientists, I get his result or lower about 20% of the time.

## Let's be precise about the $h$-index's shortcoming 

As I noted above, what Hirsch is trying to do is balance productivity and impact. You get a high score if you write lots of papers with lots of citations. I like the intuition.

How productive you are, and how well cited your papers are, are both worth knowing! 

The issue is that problems arise unless you keep them separate. Here's another example to build intuition: An $h$-index of 15 could be someone with a few papers that are all well cited, or someone with lots of papers that are mostly uncited. The Hirsch index can't tell those cases apart. 

At the very top and the very bottom that doesn't matter much: the best have high $h$-indices and the worst have low ones. But in the middle this shortcoming makes a big difference. $h$ can't really tell folks apart. And we can even use our Bayesian framework to show this explicitly. 

<div class="mfm"><div id="fig-hirsch"></div></div>

When we analyze the $h$-index using our Bayesian framework, we precisely find that it is very good at identifying the very best and the very worst researchers. 

But look at the middle. In deciles 4-8 (which is half of all scientists), it does terribly. In the middle (5-6) it's basically no better than random.

And that's a problem. *Because the middle is where we need the help.* Nobody needs an index to spot the superstars.

If you don't believe me, try it. Here's a Hirsch edition of the game from the beginning. This time there are two physicists. (These two are made up, but their papers are drawn from real data.) One of them is in the top decile, and the other one is right in the middle. Reveal the papers, one from each at a time, and click the scientist you think is on top.

<div class="mfm"><div id="fig-pair"></div></div>

The first time I played this one, I got 13 out of 15, using 2.3 papers on average. So I only needed a couple of papers to spot the star. Finding someone's place on the full scale is a very different game, as you'll know if you played the first one.

## Wrapping up

Ok. With the discussion hopefully rebooted, let's wrap it up and bring out the moral of the story.

In the 2006 paper, we wrote that 50 papers are enough to place a scientist. That's a lot of papers. And looking at the numbers now, even that was optimistic. With 50 papers and one of the best measures, we get within one decile of the right one about 90% of the time. The exact decile? That's still a coin flip.

So the key take-away is *read the papers*. The measures are chock-full of noise. Take a look at the research instead. If it resonates, then that's a person worth paying attention to.

There's also a lot that our analysis doesn't say.

- Citations aren't quality. We've tested whether measures can tell citation records apart. Whether citations capture what we care about in science is a different (and much harder) question. So again: read the papers.
- This is one field. Theoretical physicists work in small teams. In a field where papers have 50 authors, who gets the credit starts to matter, and I don't know what would happen there.
- A key assumption is that each scientist belongs to a single decile and stays there for their whole career. But we never tested that. Stay tuned for more on this question.

## What's next in this series?

The average and median are better than the $h$-index, the best paper, and random assignment. But those are just the measures that someone happened to think of. Maybe there's something much better out there?

It turns out that you can approach the idea of the very best measure in a data-driven way. Drop any starting measure, and let the citation records sort *themselves* into groups through clustering. That gives us something to hold every other measure up against: the best that you can possibly do.

That's the next post.

*P.S. I did the new analysis and built the figures together with Claude. I also discussed the text sentence-by-sentence with Claude (it kept telling me to dial it down, what's up with that 😅), so some of Claude's writing is there too. The opinions, the bad jokes, and the grudge against the $h$-index are all mine. The data is from [INSPIRE](https://inspirehep.net), an open database that covers high-energy physics.*

[^1]: It's becoming a tradition. The preprint of the original paper is dated 22 December 2005.

[^2]: Where to start? Some fields cite a lot more than others. Old papers have had more time to collect citations than new ones. People cite for all kinds of reasons, including to say that a paper is wrong. Famous papers get cited because they're famous. And some great papers go unnoticed for decades. In this post, I stick to a single field and compare papers from the same year, which takes care of some of the issue.

[^3]: The data covers papers in high-energy theory with up to ten authors. I count the citations that a paper gets in its first five years, aka $c_5$, from everything in INSPIRE. Papers from different years get different numbers of citations, so each paper is ranked against other papers from the same year. Self-citations are included.

[^4]: Yes, some of this is built in. I sorted people by their average, so of course the averages are different. The surnames are there to show that you can sort people into groups and end up with nothing. The real test is below.

[^5]: The starting point of $1/10$ is the same for all of the deciles, so it cancels. Multiplying the factors together like this treats the papers as independent draws, which is a simplification. And for the connoisseurs: I sort citation counts into classes that double in size (0, 1, 2, 3–4, 5–8, and so on). If $n_k$ is the number of papers in class $k$, the product becomes $\prod_k P(k \mid g)^{n_k}$, just like in the original paper.

[^6]: Say you want five papers with an average of 100 citations. You can write one paper with 500 citations and four that nobody cites, or five papers with 100 each. In my data, about one paper in 29 gets 100 citations or more, and only one in 1,200 gets 500 or more. Even so, if you pick five papers at random, one big hit and four zeros is roughly eight times more likely than five papers with 100 or more (one in 3 million vs. one in 21 million). Real scientists aren't random draws, of course. People who write one well-cited paper tend to write more of them.

[^7]: One important detail: when I place a physicist, the curves are built from *other* physicists. Otherwise, you'd be a witness in your own trial.

[^8]: That is, $\frac{1}{10}\sum_{r} T_{rr}$. In 2006 we used the entropy of the rows instead. That gives the same ranking.

## Notes

**References**

[1] S. Lehmann, A. D. Jackson and B. E. Lautrup, "Measures for measures," *Nature* **444**, 1003–1004 (2006). <https://doi.org/10.1038/4441003a>. Preprint: <https://arxiv.org/abs/physics/0512238>.

[2] S. Lehmann, A. D. Jackson and B. E. Lautrup, "A quantitative analysis of indicators of scientific performance," *Scientometrics* **76**, 369–390 (2008). <https://doi.org/10.1007/s11192-007-1868-8>. This is the long version.

[3] J. E. Hirsch, "An index to quantify an individual's scientific research output," *PNAS* **102**, 16569–16572 (2005). <https://doi.org/10.1073/pnas.0507655102>

[4] A.-L. Barabási, *The Formula: The Universal Laws of Success* (Little, Brown and Company, 2018).

[5] J. E. Hirsch, "Does the *h* index have predictive power?," *PNAS* **104**, 19193–19198 (2007). <https://doi.org/10.1073/pnas.0707962104>
