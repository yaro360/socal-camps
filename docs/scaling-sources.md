# Scaling the guide to the rest of Southern California

Phase 1 (Pasadena, Altadena, Los Angeles) was built by hand from primary sources, then verified on 2026-12-01. These are the repeatable sources for each next city, in priority order.

## Primary sources (same pattern in almost every city)
| Source | What it gives you | Refresh cycle |
|---|---|---|
| City Parks & Rec "Recreation Guide" (PDF/flipbook), e.g. Pasadena PRCS | Camps, leagues, aquatics, classes, resident vs non-resident fees, registration dates | Seasonal (Spring/Summer, Fall/Winter); new guide ~4–8 weeks before registration |
| City of LA Rec & Parks – PlayLA (recreation.parks.lacity.gov/play-la) + per-center flyers | $10 youth leagues, winter/summer day camps by rec center | Three-four times per year; flyers posted per center |
| LA County Parks locator + Programming Guide (parks.lacounty.gov) | Unincorporated areas (Altadena, East LA, etc.) | Seasonal PDF guide |
| YMCA of Metropolitan LA (ymcala.org day-camp and winter-day-camp pages) | Dozens of branch day camps, prices for members/community, financial aid | Annual (spring for summer) |
| Boys & Girls Clubs (bgcpasadena.org, bgcmla.org, other local clubs) | After-school and summer membership fees | Annual (July) |
| AYSO region sites (inLeague registration pages, e.g. ayso13.org, ayso1567.org) | Soccer fees by season, age divisions, scholarships | Fall opens ~May 1; spring ~Nov–Dec |
| Little League (district/league sites on SportsEngine/bluesombrero) | Baseball/softball fees and dates | Spring opens Nov–Dec; fall opens May |
| School and university camp pages (e.g. PolySummer, Caltech/iD Tech, Stratford) | Premium camps with dated prices | Annual, dates posted ~Nov–Jan |
| Franchise locators: i9 Sports, Skyhawks, iTennis, theCoderSchool, Galileo, Steve & Kate's, Launch Sports | Multi-site coverage with a "find your zip" tool | Seasonal |
| Museum/zoo/arts orgs: Kidspace, Armory, LA Zoo, Pasadena Conservatory | Specialty camps, scholarships | Annual |

## Secondary lead sources (use for discovery, not as the final price)
- Summerground winter/summer guides (summerground.com/guides/...) – useful for winter-break lists; mark `data_basis` as secondary and confirm prices on the provider page.
- LA Summer Camps / local parent blogs and newsletters (PasadenaNow, Hey SoCal for facility news).
- Google Maps / Places search (e.g. "youth soccer near [zip]") scraped via the Apify Google Maps actor, or the PlacesSearch tool, to catch small clubs not in any guide.
- State child-care licensing and school-district community-ed pages (PUSD, LAUSD Beyond the Bell) for after-school and free programs.

## Pipeline recommendation
1. Build a seed list per city: its Parks & Rec guide, the county/city Y, BGC, AYSO region(s), Little League, and the franchise locators above.
2. Add a Places-search sweep per zip (Apify Google Maps) for categories: soccer, basketball, gymnastics, martial arts, swim, tennis, dance, music, STEM camp.
3. For every candidate, fetch the provider page and capture: ages, dates, hours/extended care, price, registration window, URL. Leave price as "Contact / varies" if not public.
4. Re-run URL checks (curl status) before each publish; treat 202/403/406 as bot-protected, confirm with a normal browser fetch.
5. Re-verify on a seasonal calendar: Nov–Jan (summer launch + winter leagues), May (fall leagues), Aug (fall classes). Store `source_verified_date` per program.

## Known caveats
- City of Pasadena and some other city sites return HTTP 202/403 to scripted requests (bot challenge); content still loads in normal fetchers and browsers.
- Many 2027 camp prices are not posted until January–March; the data shows the latest published (2026) rate and labels it.
- Resident vs non-resident pricing (Pasadena PRCS) differs sharply; the guide shows the resident rate first.
- Skill level is rarely published explicitly; "All Levels" is used unless the provider describes a tryout, evaluation or advanced tier.
- Fire-recovery context: Altadena parks (Farnsworth, Charles White, Loma Alta) are in phased reopening/rebuild after the Jan 2025 Eaton Fire—re-check status each season.
