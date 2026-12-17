# DSW Store

A small online shop built with Next.js, Tailwind CSS and the [Fake Store API](https://fakestoreapi.com/docs).

You can browse products, search, filter and sort them, open a product for more details, and log in or out.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

**Test login:** `johnd` / `m38rmF$`

## Folders

- `src/app`: pages
- `src/components`: navbar, product list and product card
- `src/services`: API calls
- `src/utils`: small helpers for prices, sorting and login

## NOTES

- Currency used as '$' because API doesnt give one.
- API sorts only by id, so I sort it by price and rating in my own code.
- Cart and About are just for demo
- Used Claude AI for guidance on setup, code, debugging and styling