# Photo checklist

Pages that still show a tinted placeholder instead of a photo. Save each file in `public/images/` with the suggested name, then tell us (or add `image` and `alt` yourself in the content file listed).

## Specs

- **Format:** JPEG (or WebP). Next.js converts to AVIF/WebP automatically, so send the best original you have.
- **Size:** at least 2000 px on the long edge for banners, 1600 px for cards. Under about 1 MB each is plenty.
- **Orientation:** landscape for banners and cards. Keep the subject away from the edges, because crops vary by screen.
- **Rights:** use only photos you own or have a licence for. Write alt text that describes what is in the picture.

## Needed

| #   | Suggested filename            | Subject                                                                        | Where it appears                                                                                        | Content file                                                |
| --- | ----------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | `lake-kivu.jpg`               | Lake Kivu at sunrise or sunset, boats or villas on the shore                   | Destination page "Lake Kivu", experience "Lake Kivu retreats", journal post "Lake Kivu and slow travel" | `src/content/destinations.ts`, `experiences.ts`, `posts.ts` |
| 2   | `kigali-city.jpg`             | Kigali skyline, a street, or Kimironko Market                                  | Destination "Kigali", journal post "A day in Kigali"                                                    | `destinations.ts`, `posts.ts`                               |
| 3   | `queen-elizabeth-kazinga.jpg` | Hippos or elephants on the Kazinga Channel, or a tree-climbing lion at Ishasha | Destination "Queen Elizabeth National Park"                                                             | `destinations.ts`                                           |
| 4   | `zanzibar-beach.jpg`          | White-sand beach, a dhow at sunset, or Stone Town doorways                     | Destination "Zanzibar"                                                                                  | `destinations.ts`                                           |
| 5   | `nairobi-giraffes.jpg`        | Giraffes with the Nairobi skyline, or the Giraffe Centre                       | Destination "Nairobi"                                                                                   | `destinations.ts`                                           |
| 6   | `honeymoon-dinner.jpg`        | A candlelit dinner or a couple at a lodge terrace                              | Experience "Honeymoons and celebrations"                                                                | `experiences.ts`                                            |
| 7   | `stay-lakeside-villa.jpg`     | A lakeside villa or terrace                                                    | Stays page, "Lakeside villas"                                                                           | `src/app/stays/page.tsx`                                    |
| 8   | `stay-city-hotel.jpg`         | A boutique city hotel room or lobby                                            | Stays page, "City hotels"                                                                               | `src/app/stays/page.tsx`                                    |

## People

| #   | Suggested filename | Subject                                             | Where it appears                                                      |
| --- | ------------------ | --------------------------------------------------- | --------------------------------------------------------------------- |
| 9   | `team-[name].jpg`  | Portrait of each team member, 4:5, plain background | About page, team grid (`src/app/about/page.tsx`)                      |
| 10  | `about-team.jpg`   | The team together, or a designer with guests        | About page story (optional; the page currently uses an Akagera photo) |

## Optional upgrades

- **Travel guide articles** "Visas and entry", "Health and safety" and "Money, tipping and connectivity" have no banner photo. They look fine without, but a photo helps sharing.
- **Kenya giraffes** (`kenya-giraffes-mara.jpeg`) is only 1067 px wide and may look soft as a full-width banner. A larger version would help.
- **Unused photos** already in the folder: the leopard (named Chitabe, which is in Botswana, so we left it out), `Giraffes-in-Akagera-National-Park.jpeg`, `GORILLA-1366x2048.jpeg`, `gorilla-trekking-in-Rwanda-1.jpeg`, `20230612_153741-1.jpeg` and two Instagram screenshots. The Instagram screenshots should be replaced with original files before launch.
- **Open Graph share image** uses the hero gorilla photo. Regenerate it if you change the hero.
