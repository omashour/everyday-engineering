# Upload sheet — 018: One Long Line Beats Five Short Ones

Copy each box into YouTube Studio.

## Files
- [x] Video: `renders/018-one-long-line-beats-five-short.mp4`
- [x] Thumbnails (upload all for YouTube's A/B test: Thumbnail → Test & compare): `thumbnails/thumb-1.png`, `thumbnails/thumb-2.png`
- [x] Captions: `captions.srt` (Subtitles → Add language: English → Upload file → With timing)

## Title (35 characters)
```text
One Long Line Beats Five Short Ones
```
Alternates: Why One Long Line Is Faster Than Five Short Ones · The Checkout Math That Cuts Your Wait From 16 to 2

## Description (1544 characters)
```text
Five cashiers with five short lines, or one long line that snakes across the room? The long line looks worse, but in a standard queueing model, with the same cashiers and the same customers, the average wait drops from 16 minutes to just over 2.

You'll learn why separate lines leave cashiers free while people wait in other lanes (about two thirds of the time in this example), how engineers use the Erlang C formula (1917) to find the wait in one shared line, and how the gap grows as cashiers get busier. The same idea runs airport security, banks, theme parks and many call centers.

Model assumptions: 5 identical cashiers, Poisson arrivals averaging 60 an hour, independent exponential checkout times averaging 4 minutes, shoppers who pick a lane at random and stay in it, steady operation (five M/M/1 queues vs. one M/M/5 queue). Waits are time in line before checkout, averaged over all shoppers. Real shoppers pick shorter lines and switch lanes, which can narrow the gap.

Chapters
0:00 16 minutes or 2?
0:17 The model
0:41 Eighty percent busy
1:05 Five separate lines
1:34 The free cashier
2:17 One shared line
2:39 The Erlang C formula
3:09 Plugging in
3:41 Side by side
3:59 The two curves
4:25 Busier and busier
4:53 Why pooling wins
5:17 The shortest-line trap
5:29 Where engineers use this
5:51 The fine print
6:19 Back to the checkout
6:38 Remember this

Math, physics and engineering, explained through everyday things.
Subscribe: https://www.youtube.com/@EverydayEngineeringExplained

#engineering #math #EverydayEngineering
```

## Tags
```text
queueing theory, waiting lines, single line vs multiple lines, Erlang C, pooling, industrial engineering, operations research, checkout lines, queue design, M/M/c queue, utilization, call center staffing, airport security line, shortest line, everyday engineering, math explained
```

## Settings
- Playlist: **Industrial Engineering**
- Audience: **No, it's not made for kids**
- Category: **Education**
- Video language: **English**
- Caption certification: **None**
- License: **Standard YouTube License**
- Altered or synthetic content: **decide per video using YouTube's current guidance on realistic AI-generated content (the narration voice is AI-generated).**
- End screen: from 6:57 to the end (7 s): one video ("Best for viewer") on the rectangle, Subscribe on the circle
- Video length: **7:04**

## Pinned comment
```text
Quick question: same model, but now the cashiers are 90% busy. Separate lines average 36 minutes of waiting. What does one shared line average? Answer: about 6 minutes (Erlang C ≈ 0.762, so 0.762 × 4 ÷ (5 × 0.1) ≈ 6.1 min).
```

## Shorts
### Short 1
- File: `renders/018-one-long-line-beats-five-short-short-1.mp4`
- Title: `Why one long line beats five short ones #shorts`
- Related video: link it to the main video

```text
In a simple queueing model, five randomly chosen lanes average a 16-minute wait. One shared line: just over 2. Here's why.

Full video: [paste the main video's link]

#shorts #engineering #math
```

### Short 2
- File: `renders/018-one-long-line-beats-five-short-short-2.mp4`
- Title: `Why the shortest line isn't always the fastest #shorts`
- Related video: link it to the main video

```text
Picked the shortest line and still watched the next one move faster? Here's the fix engineers use.

Full video: [paste the main video's link]

#shorts #engineering #math
```

## After uploading
Mark it published (app: "Mark as published", or `npm run publish -- 018 --url <link>`). It updates the topic list and pushes to GitHub.
