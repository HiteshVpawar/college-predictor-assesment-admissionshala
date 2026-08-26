Assesment 
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

first clone the repo from the git repository

second run the command

```bash
npm install
# or

```

second , run the development server:

```bash
npm run dev
# or

```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.


FINAL HANDOFF

Q 1) rest api 

endpoint: POST /api/v1/college-prediction — 
Request: {"course":"B.Tech","state":"Maharashtra","maxFee":200000,"rank":10000}
Response: {"result":[{"id":1,"name":"Western School of Engineering","course":"B.Tech","state":"Maharashtra","closingRank":25000,"annualFee":145000}]}

q 2 )  Account & sequrity

Store users in a user table and save predictions in a prediction table linked with user.id.
Use JWT authentication, RBAC authorization, Helmet, CORS, HTTPS, HTTP-only cookies, and rate limiting.


Q 3) data and model 

Create colleges, courses, states, users, and predictions tables. The predictions table should reference the user and selected colleges/results through relationships.
Add indexes on frequently queried fields and use composite indexing where appropriate.


Q 4 ) SEO and performance
 Use SSR, SSG, metadata descriptions, semantic tags, and structured data.
Improve Core Web Vitals by optimizing images, reducing JavaScript/client-side work, lazy-loading non-critical content, and minimizing layout shifts.





