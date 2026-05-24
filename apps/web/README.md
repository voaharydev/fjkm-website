This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load Inter, a custom Google Font.

## Calendrier (Google Sheet)

The `/calendrier` page loads events from a published Google Sheet exported as CSV. Copy `.env.example` to `.env.local` and set:

```bash
GOOGLE_SHEET_ID=your_sheet_id
GOOGLE_SHEET_GID=0
GOOGLE_SHEET_RECURRING_GID=995235577
```

The sheet ID is the long string in the spreadsheet URL: `https://docs.google.com/spreadsheets/d/{GOOGLE_SHEET_ID}/edit`. Use `GOOGLE_SHEET_GID` for one-off events and `GOOGLE_SHEET_RECURRING_GID` for the recurring tab (`gid` from the tab URL).

### One-off events (tab 1)

First row must be headers (case-insensitive):

| Column        | Required | Example                     | Notes                                                               |
| ------------- | -------- | --------------------------- | ------------------------------------------------------------------- |
| `date`        | yes      | `2026-05-24`                | ISO `YYYY-MM-DD` or `DD/MM/YYYY`                                    |
| `time`        | yes      | `10:00`                     | 24-hour `HH:mm` (seconds optional)                                  |
| `title`       | yes      | `Fotoam-pivavahana Alahady` | Event title                                                         |
| `color`       | no       | `blue`                      | `blue`, `green`, `orange`, `purple`, or `rose` (defaults to `blue`) |
| `branch`      | no       | `SSA`                       | Reserved for future branch filtering                                |
| `description` | no       | `…`                         | Shown in the day detail modal when present                          |

### Recurring events (tab 2)

| Column               | Required | Example   | Notes                                                |
| -------------------- | -------- | --------- | ---------------------------------------------------- |
| `frequency`          | yes      | `weekly`  | `weekly` or `monthly`                                |
| `weekday`            | yes      | `sunday`  | `monday`…`sunday` (FR/MG aliases supported)          |
| `week_of_month`      | monthly  | `1`       | `1`–`5` or `last`                                    |
| `shift_if_5_sundays` | no       | `yes`     | Shifts 3rd/4th Sunday rules when month has 5 Sundays |
| `time`               | yes      | `10:00`   | 24-hour `HH:mm`                                      |
| `title`              | yes      | `…`       | Event title                                          |
| `color`              | no       | `blue`    | Same palette as one-off events                       |
| `category`           | no       | `sampana` | `fitandremana`, `sampana`, or `voamiera`             |
| `branch`             | no       | `SSA`     | Branch code                                          |
| `description`        | no       | `…`       | Shown in the day detail modal                        |

### Publish the sheet

1. Create the spreadsheet with the columns above.
2. **Share** → « Anyone with the link » as **Viewer**.
3. Copy the sheet ID into `GOOGLE_SHEET_ID`.
4. Restart the dev server (or wait ~5 minutes in production for ISR revalidation).

Events are cached server-side for 5 minutes (`revalidate: 300`).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
