# One Long Line Beats Five Short Ones

Generated from scenes.yaml. Edit scenes.yaml, not this file.

### S01 · photo-overlay · ~0:00

Five cashiers, five short lines. Or one long line that snakes across the room. The long line looks worse. But with the same cashiers, your average wait drops from sixteen minutes to about two.

### S02 · title-card · ~0:14

Let's find out why, with the math engineers use to design waiting lines.

### S03 · bullets · ~0:20

Here's the setup. A store has five cashiers. Each one takes four minutes per customer, on average. Customers arrive at random, sixty an hour in total. Some have a few items and some have a full cart, so service times are random too. And for now, nobody switches lines.

### S04 · equation-steps · ~0:40

First, how busy is each cashier? One cashier serves fifteen customers an hour, because sixty minutes divided by four is fifteen. Five cashiers can serve seventy five an hour. Sixty arrive. That's lambda, the arrival rate. Sixty over seventy five is zero point eight. Every cashier is busy eighty percent of the time. Engineers call this the utilization, written with the Greek letter rho.

### S05 · equation-steps · ~1:06

Start with five separate lines. Each customer picks a lane and stays in it. So each lane gets twelve customers an hour, and each cashier is still eighty percent busy. A line with one server has a simple formula. If you saw our video on waiting lines, it's the same one. The average wait in line is rho over one minus rho, times the service time. Zero point eight over zero point two is four. Four times four minutes is sixteen minutes.

### S06 · diagram · ~1:39

But look at what happens in real lanes. Lane two is empty, and its cashier is standing there with nothing to do. Lane four has four people waiting. That free cashier can't help them, because they're stuck in the wrong line. A computer simulation of these five lanes shows how often this happens. About two thirds of the time, at least one cashier is idle while somebody else is waiting.

### S07 · big-fact · ~2:08

Two thirds of the time. That's capacity the store is paying for and throwing away. Every minute a cashier stands idle while you wait in another lane is a minute of wasted work.

### S08 · diagram · ~2:22

Now put everyone in one line. The person at the front goes to whichever cashier is free next. With one shared line, it's impossible for a cashier to sit idle while someone is waiting. The moment any cashier frees up, the next person walks over. The same five cashiers, the same sixty customers, the same four minutes each. Only the line changed.

### S09 · equation-steps · ~2:47

To get the wait for one shared line, engineers use a formula from about a hundred years ago. Agner Erlang, a Danish engineer, worked it out for telephone exchanges, where calls wait for a free line. It's called the Erlang C formula. It gives the chance that an arriving customer has to wait at all. It looks heavy, but it only needs two numbers. c is the number of cashiers. a is the load, the arrival rate times the service time.

### S10 · equation-steps · ~3:20

For our store, sixty customers an hour is one customer per minute. One per minute times four minutes gives a load of four. Put c equals five and a equals four into the formula, and you get zero point five five four. So in one shared line, you have to wait only about fifty five percent of the time. The average wait is that chance times the service time, divided by c times one minus rho. That's zero point five five four times four, over one. About two point two minutes.

### S11 · table · ~3:57

Here they are side by side. With separate lines, you have to wait eighty percent of the time. With one line, fifty five percent. The average wait drops from sixteen minutes to two point two. That's about seven times shorter. And the long waits almost vanish. The chance of waiting more than ten minutes falls from almost one in two to about one in twenty two.

### S12 · graph · ~4:24

Here's the whole story as a graph. Across the bottom is how busy the cashiers are. Up the side is the average wait. The red curve is five separate lines. The blue curve is one shared line. Both curves shoot up as the cashiers get close to full. But the red one takes off much earlier. At eighty percent busy, it's already at sixteen minutes, while the blue curve has barely left the floor.

### S13 · table · ~4:54

What if the store gets busier, or quieter? At fifty percent busy, separate lines average four minutes, and one line averages a fraction of a minute. At seventy percent, about nine minutes against one. At eighty percent, sixteen against two point two. At ninety percent, it's thirty six minutes against about six. At ninety five percent, seventy six minutes against fourteen. The gap in minutes keeps growing. Busy systems need pooling the most.

### S14 · bullets · ~5:23

So why does one line win? Three reasons. First, a cashier is never idle while someone waits. Second, a slow customer can only tie up one cashier. In separate lines, a slow customer ahead of you blocks your whole lane. Third, bad luck is shared by everyone, instead of landing on whoever picked the wrong lane. And as a bonus, it's fair. First come, first served, every time.

### S15 · big-fact · ~5:51

That's also why the other line always seems to move faster. With five lanes, your lane is the fastest only about one time in five. Four times out of five, some other lane beats yours. With one shared line, there is no other lane to envy.

### S16 · photo-overlay · ~6:10

Once you know this, you'll see it everywhere. Airport check in and security. Banks and post offices. Theme park rides. That snaking line with ropes, feeding the next free counter, is pooling. Call centers do it with phone calls. All calls wait in one queue, and the next free agent takes the next call. That's exactly the telephone problem Erlang was solving.

### S17 · bullets · ~6:35

There's some fine print. Our model assumed nobody switches lanes. Real shoppers do, and that narrows the gap, but it rarely closes it completely, because you can't see who has the slow cart. Walking from the front of the line to a free counter adds a few seconds per customer. A single line needs floor space. And a long line looks slower, even when it isn't. That's why some stores use one line with a screen calling the next free cashier.

### S18 · big-fact · ~7:08

So back to our store. Same five cashiers. Same sixty customers an hour. Same four minutes each. Just turning five lines into one cuts the average wait from sixteen minutes to about two. No new staff, no faster scanners. Just better math.

### S19 · bullets · ~7:25

Remember this. Separate lines waste capacity, because a server can sit idle while you wait. One shared line pools the servers, so that never happens. The Erlang C formula tells you exactly how much that's worth. And the busier the system, the more pooling matters.

### S20 · end-card · ~7:44

If you enjoyed this one, please give it a like and subscribe for more everyday engineering. Thanks for watching!

---
1155 words · about 7:52 at 150 words per minute
