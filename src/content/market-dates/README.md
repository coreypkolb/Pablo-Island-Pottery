# Market dates

Each file here is one day Jill has a booth at a market or fair. The "Where to find it" page (`/find-it`) lists the ones that haven't happened yet, soonest first. When there are none, the market card doesn't show at all, so the page has just the co-op and the studio.

**Every file here now is a placeholder.** Anything in `[brackets]` is waiting on Jill. Delete these and add real ones.

## Add a date

1. Make a file named for the date and market: `2027-03-14-arts-in-the-park.md`.
   The name becomes the calendar file's address, so use lowercase words joined by hyphens.
2. Copy the template below into it and fill it in.
3. Run `npm run build`. If anything is missing, the build stops and names the file and field.

Past dates drop off the page the next time the site is built. Once the site has a host, we'll set up a daily rebuild so this happens every morning without anyone touching it. You can delete old files whenever you like.

```md
---
date: 2027-03-14                 # the day of the market
market: Arts in the Park         # the market or fair's name
booth: "12"                      # optional: booth number or name, in quotes
place: Jarboe Park               # where it is: a park, building or street address
city: Neptune Beach              # town, used for directions
hours: 9 AM to 2 PM              # optional: plain words
---
```
