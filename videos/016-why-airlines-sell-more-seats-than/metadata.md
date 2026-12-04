**Title:** Why Airlines Sell More Seats Than They Have
**Alternates:** 100 Seats, 108 Bookings: Why Airlines Overbook · The Math Behind Overbooked Flights
**Playlist:** industrial-engineering
**Description:** Why would an airline take 108 bookings for a 100-seat plane? With a little probability, you can work out how many extra bookings make sense.

Using a simple example, you'll see how show-ups follow a binomial distribution, why taking exactly 100 bookings leaves about 10 seats empty on average, and how the trade-off between an empty seat and an overbooked passenger gives a simple rule: keep adding bookings while the chance that the others fill every seat stays below the cost ratio. This is a classic industrial engineering problem, and similar trade-offs show up in hotels and bakeries.

Model assumptions (a hypothetical flight): 100 seats, each booked passenger shows up independently with a 90% chance, +$200 per boarded passenger, a net −$800 for each passenger over capacity, and enough demand to fill extra bookings. The dollar figures are "expected return" in this model, not an airline's total profit. Real airlines use booking and cancellation forecasts, and the inputs vary by flight.

References:
U.S. Department of Transportation, Bumping & Oversales: https://www.transportation.gov/individuals/aviation-consumer-protection/bumping-oversales
14 CFR § 250.2b, Carriers to request volunteers for denied boarding: https://www.law.cornell.edu/cfr/text/14/250.2b

Chapters
[paste chapters.txt here]
**Tags:** overbooking, airline overbooking, why airlines overbook, probability, binomial distribution, industrial engineering, operations research, newsvendor problem, revenue management, expected value, engineering math, everyday engineering, denied boarding, statistics explained
**Pinned comment:** Quick question: in our model, if an overbooked passenger cost the same $200 as an empty seat, what would the cutoff chance be? Answer: 200 / (200 + 200) = 50%. You'd keep adding bookings while the chance that the others fill every seat stays below one half.
