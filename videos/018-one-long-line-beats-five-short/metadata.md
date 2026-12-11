**Title:** One Long Line Beats Five Short Ones
**Alternates:** Why One Long Line Is Faster Than Five Short Ones · The Checkout Math That Cuts Your Wait 7×
**Playlist:** industrial-engineering
**Description:** Five cashiers with five short lines, or one long line that snakes across the room? The long line looks worse, but with the same cashiers and the same customers, the average wait drops from 16 minutes to about 2.

You'll learn why separate lines waste capacity (a cashier can sit idle while you're stuck in another lane), how engineers use the Erlang C formula to find the wait in a single shared line, and why pooling matters more the busier a system gets. The same idea runs airport security, banks, theme parks and call centers.

Assumptions: 5 cashiers, 4 minutes per customer on average, 60 customers an hour, random arrivals and random service times (an M/M/5 queue vs. five M/M/1 queues), and no lane switching. The "two thirds of the time" figure comes from a computer simulation of the five separate lanes. Real shoppers switch lanes, which narrows the gap.

Chapters
[paste chapters.txt here]
**Tags:** queueing theory, waiting lines, single line vs multiple lines, Erlang C, pooling, industrial engineering, operations research, checkout lines, queue design, M/M/c queue, utilization, call center staffing, airport security line, why the other line is faster, everyday engineering, math explained
**Pinned comment:** Quick question: same store, but now the cashiers are 90% busy. Separate lines average 36 minutes. What does one shared line average? Answer: about 6 minutes (Erlang C ≈ 0.762, so 0.762 × 4 ÷ (5 × 0.1) ≈ 6.1 min).
