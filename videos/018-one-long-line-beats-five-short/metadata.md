**Title:** One Long Line Beats Five Short Ones
**Alternates:** Why One Long Line Is Faster Than Five Short Ones · The Checkout Math That Cuts Your Wait From 16 to 2
**Playlist:** industrial-engineering
**Description:** Five cashiers with five short lines, or one long line that snakes across the room? The long line looks worse, but in a standard queueing model, with the same cashiers and the same customers, the average wait drops from 16 minutes to just over 2.

You'll learn why separate lines leave cashiers free while people wait in other lanes (about two thirds of the time in this example), how engineers use the Erlang C formula (1917) to find the wait in one shared line, and how the gap grows as cashiers get busier. The same idea runs airport security, banks, theme parks and many call centers.

Model assumptions: 5 identical cashiers, Poisson arrivals averaging 60 an hour, independent exponential checkout times averaging 4 minutes, shoppers who pick a lane at random and stay in it, steady operation (five M/M/1 queues vs. one M/M/5 queue). Waits are time in line before checkout, averaged over all shoppers. Real shoppers pick shorter lines and switch lanes, which can narrow the gap.

Chapters
[paste chapters.txt here]
**Tags:** queueing theory, waiting lines, single line vs multiple lines, Erlang C, pooling, industrial engineering, operations research, checkout lines, queue design, M/M/c queue, utilization, call center staffing, airport security line, shortest line, everyday engineering, math explained
**Pinned comment:** Quick question: same model, but now the cashiers are 90% busy. Separate lines average 36 minutes of waiting. What does one shared line average? Answer: about 6 minutes (Erlang C ≈ 0.762, so 0.762 × 4 ÷ (5 × 0.1) ≈ 6.1 min).
