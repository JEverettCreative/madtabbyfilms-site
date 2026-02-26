# Mad Tabby Films — Build Notes (Feb 19, 2026)

## Changes Made

### About Us Section
- Added **headshot placeholder boxes** (float-right, 100x100px dark squares with initials "JE" / "CH") to each bio
- Text wraps naturally around the images
- **ACTION NEEDED:** Replace placeholder divs with actual `<img>` tags pointing to real headshots. Search for `<!-- Replace with actual headshot -->` in the HTML.

### Our Work / Portfolio Section
- **Replaced flat grid** with **3 categorized tabs**: Narrative/Cinematic, Corporate, Commercial/Industrial
- Clicking a tab reveals only projects in that category
- Corporate visitors won't see horror thumbnails (Libra, Bump in the Night, etc.)
- **Existing projects preserved** and sorted into appropriate categories
- **Placeholder projects added** to Corporate and Commercial categories to fill them out:
  - "Corporate Training Series" and "Internal Communications Reel" (Corporate)
  - "Product Launch Spot" and "Brand Anthem" (Commercial)
- **ACTION NEEDED:** Replace placeholder project names with real projects or remove them. Add real thumbnail images to all portfolio cards.

### Footer / Awards Area
- Added a **Recognition & Selections** section above footer with 8 items
- **None are clickable** — all plain text spans
- Footer social links converted from `<a>` to non-clickable `<span>` elements
- **ACTION NEEDED:** Replace placeholder award/recognition items with real ones. Jonathan — which festivals, awards, or selections should be listed here?

## Still Needs Jonathan's Input
1. **Real headshot photos** for Jonathan and Courtney
2. **Real award/festival recognition** to replace the 8 placeholder items
3. **Confirm project categorization** — are KB4, Corporate Training, etc. in the right buckets?
4. **Placeholder projects** — replace "Corporate Training Series", "Internal Communications Reel", "Product Launch Spot", "Brand Anthem" with actual work
5. **Portfolio thumbnails** — all cards currently use gradient placeholders; need real images or stills
6. **Social links** — Instagram and IMDb links are still `#` placeholders
