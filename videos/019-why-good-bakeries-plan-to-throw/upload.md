# Upload sheet — 019: Why Bakeries Bake More Bread Than They Expect to Sell

Copy each box into YouTube Studio.

## Files
- [x] Video: `renders/019-why-good-bakeries-plan-to-throw.mp4`
- [x] Thumbnails (upload all for YouTube's A/B test: Thumbnail → Test & compare): `thumbnails/thumb-1.png`, `thumbnails/thumb-2.png`
- [x] Captions: `captions.srt` (Subtitles → Add language: English → Upload file → With timing)

## Title (53 characters)
```text
Why Bakeries Bake More Bread Than They Expect to Sell
```
Alternates: Why Baking 20 Extra Loaves Can Pay Off · The Newsvendor Problem: When Leftovers Are the Smart Plan

## Description (1561 characters)
```text
A bakery whose customers want about 100 loaves on an average day should bake 100, right? In a simple model of an example bakery, the most profitable plan is to bake 120 and expect some loaves left over at closing.

You'll learn the newsvendor problem, one of the classic problems in industrial engineering: compare the cost of running out with the cost of a leftover, find the critical ratio, and bake enough to meet all demand on that share of days. The same idea applies to fresh food, flowers, newspapers, seasonal clothing and event merchandise.

Model assumptions: a loaf sells for $4 and costs $1 to bake, unsold loaves recover nothing in the base case, one batch per day, and daily demand is spread evenly between 60 and 140 loaves (treated as a smooth range; average 100). Profit is sales minus baking costs; fixed overhead is left out. Real bakeries estimate demand from sales history, which can undercount demand on sold-out days. Lost future business, discounts and donations change the costs and the answer.

Chapters
0:00 More bread than sales
0:16 The bakery model
0:44 Two kinds of mistakes
1:06 Just bake the average?
1:17 One loaf at a time
1:46 The critical ratio
2:07 Finding the number
2:29 The profit curve
2:48 Checking the peak
3:13 Side by side
3:39 When the costs change
4:05 Where engineers use this
4:26 The fine print
5:01 Back to the bakery
5:20 Remember this

Math, physics and engineering, explained through everyday things.
Subscribe: https://www.youtube.com/@EverydayEngineeringExplained

#engineering #math #EverydayEngineering
```

## Tags
```text
newsvendor problem, critical ratio, inventory management, industrial engineering, operations research, bakery math, food waste, overage cost, underage cost, uncertain demand, expected profit, perishable inventory, how much to order, supply chain, everyday engineering, math explained
```

## Settings
- Playlist: **Industrial Engineering**
- Audience: **No, it's not made for kids**
- Category: **Education**
- Video language: **English**
- Caption certification: **None**
- License: **Standard YouTube License**
- Altered or synthetic content: **decide per video using YouTube's current guidance on realistic AI-generated content (the narration voice is AI-generated).**
- End screen: from 5:39 to the end (7 s): one video ("Best for viewer") on the rectangle, Subscribe on the circle
- Video length: **5:46**

## Pinned comment
```text
Quick question: same demand (spread evenly from 60 to 140), but now a loaf sells for $5 and costs $1, with leftovers recovering nothing. How many loaves should the bakery bake? Answer: 124 (critical ratio 4 ÷ (4 + 1) = 0.8, so 60 + 0.8 × 80 = 124).
```

## Shorts
### Short 1
- File: `renders/019-why-good-bakeries-plan-to-throw-short-1.mp4`
- Title: `Why a bakery bakes 120 loaves for 100 customers #shorts`
- Related video: link it to the main video

```text
Why bake more than average demand? Because running out costs more than one extra loaf.

Full video: [paste the main video's link]

#shorts #engineering #math
```

### Short 2
- File: `renders/019-why-good-bakeries-plan-to-throw-short-2.mp4`
- Title: `Should a bakery bake the average? #shorts`
- Related video: link it to the main video

```text
If customers want about 100 loaves on an average day, should a bakery bake 100? In a simple model, no.

Full video: [paste the main video's link]

#shorts #engineering #math
```

## After uploading
Mark it published (app: "Mark as published", or `npm run publish -- 019 --url <link>`). It updates the topic list and pushes to GitHub.
