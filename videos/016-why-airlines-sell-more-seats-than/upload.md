# Upload sheet — 016: Why Airlines Sell More Seats Than They Have

Copy each box into YouTube Studio.

## Files
- [x] Video: `renders/016-why-airlines-sell-more-seats-than.mp4`
- [x] Thumbnails (upload all for YouTube's A/B test: Thumbnail → Test & compare): `thumbnails/thumb-1.png`, `thumbnails/thumb-2.png`
- [x] Captions: `captions.srt` (Subtitles → Add language: English → Upload file → With timing)

## Title (43 characters)
```text
Why Airlines Sell More Seats Than They Have
```
Alternates: 100 Seats, 108 Bookings: Why Airlines Overbook · The Math Behind Overbooked Flights

## Description (1774 characters)
```text
Why would an airline take 108 bookings for a 100-seat plane? With a little probability, you can work out how many extra bookings make sense.

Using a simple example, you'll see how show-ups follow a binomial distribution, why taking exactly 100 bookings leaves about 10 seats empty on average, and how the trade-off between an empty seat and an overbooked passenger gives a simple rule: keep adding bookings while the chance that the others fill every seat stays below the cost ratio. This is a classic industrial engineering problem, and similar trade-offs show up in hotels and bakeries.

Model assumptions (a hypothetical flight): 100 seats, each booked passenger shows up independently with a 90% chance, +$200 per boarded passenger, a net −$800 for each passenger over capacity, and enough demand to fill extra bookings. The dollar figures are "expected return" in this model, not an airline's total profit. Real airlines use booking and cancellation forecasts, and the inputs vary by flight.

References:
U.S. Department of Transportation, Bumping & Oversales: https://www.transportation.gov/individuals/aviation-consumer-protection/bumping-oversales
14 CFR § 250.2b, Carriers to request volunteers for denied boarding: https://www.law.cornell.edu/cfr/text/14/250.2b

Chapters
0:00 100 seats, 108 bookings
0:17 Why seats go empty
0:53 Counting who shows up
1:21 The curve of show-ups
1:59 Empty seat vs overbooked passenger
2:28 Trying every number
3:09 The 20% rule
3:52 What 108 looks like
4:33 What changes the answer
4:59 The same trade-off elsewhere
5:24 Back at the gate
5:37 Remember this

Math, physics and engineering, explained through everyday things.
Subscribe: https://www.youtube.com/@EverydayEngineeringExplained

#engineering #math #EverydayEngineering
```

## Tags
```text
overbooking, airline overbooking, why airlines overbook, probability, binomial distribution, industrial engineering, operations research, newsvendor problem, revenue management, expected value, engineering math, everyday engineering, denied boarding, statistics explained
```

## Settings
- Playlist: **Industrial Engineering**
- Audience: **No, it's not made for kids**
- Category: **Education**
- Video language: **English**
- Caption certification: **None**
- License: **Standard YouTube License**
- Altered or synthetic content: **decide per video using YouTube's current guidance on realistic AI-generated content (the narration voice is AI-generated).**
- End screen: from 5:59 to the end (7 s): one video ("Best for viewer") on the rectangle, Subscribe on the circle
- Video length: **6:07**

## Pinned comment
```text
Quick question: in our model, if an overbooked passenger cost the same $200 as an empty seat, what would the cutoff chance be? Answer: 200 / (200 + 200) = 50%. You'd keep adding bookings while the chance that the others fill every seat stays below one half.
```

## Shorts
### Short 1
- File: `renders/016-why-airlines-sell-more-seats-than-short-1.mp4`
- Title: `Why Sell 108 Tickets for 100 Seats? #shorts`
- Related video: link it to the main video

```text
In a simple example, probability shows why an airline might take 108 bookings for 100 seats.

Full video: [paste the main video's link]

#shorts #engineering #math
```

### Short 2
- File: `renders/016-why-airlines-sell-more-seats-than-short-2.mp4`
- Title: `The Math Behind One More Airline Ticket #shorts`
- Related video: link it to the main video

```text
In a simple example, one fraction decides whether an airline should take one more booking.

Full video: [paste the main video's link]

#shorts #engineering #math
```

## After uploading
Mark it published (app: "Mark as published", or `npm run publish -- 016 --url <link>`). It updates the topic list and pushes to GitHub.
