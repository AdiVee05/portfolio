// All your projects live here. To add a new one, copy an object, paste it
// into the array, and change the fields. The home page and the project
// pages are built from this list automatically.
export const projects = [
  {
    slug: 'restaurant-pricing-pipeline', // used in the URL: /#/projects/<slug>
    title: "Wednesday's Pricing Pipeline",
    summary:
      'A data pipeline on Azure for a made-up fast food chain. It ingests daily sales, stores them in SQL, and estimates how price changes affect demand.',
    tags: ['Python', 'FastAPI', 'Azure', 'SQL', 'Streamlit'],
    // Fast food price theme for this project's card and home panel
    theme: { color: '#d7322d', accent: '#f6c445', font: '"Fredoka", sans-serif', fontWeight: 700 }, // ketchup red + mustard
    // Optional: a screenshot of the dashboard. Save it in public/ and put the file name here.
    // Optional screenshot on the Projects page card. Left empty on purpose:
    // the screenshots live on the project's own page instead.
    image: '',
    year: '2026',
    links: {
      live: 'https://wednesdays-pricing.streamlit.app',
      code: 'https://github.com/AdiVee05/restaurant-pricing-pipeline', // checked: public repo
    },
    // Everything below only shows on the project's own page (a README-style case study).
    // Short honest label shown on the project card
    label: 'Personal project with a made-up company and simulated data',
    // One plain sentence under the title (instead of a row of stats)
    intro: "I built this on my own starting in June 2026. It runs on 15K+ simulated sales and is live now.",
    // Why I built it
    problem:
      "At Wendy's I saw how much goes into pricing decisions across markets, like markups, tiers, and surcharges. I wanted to see the other side of it. Once a price changes, how do you measure what it did to demand? So I made up a fast food chain, Wednesday's, gave it realistic sales, and built a pipeline to answer that.",
    // The one question the project answers, shown as a callout
    question: "If Wednesday's raises the price of a menu item, how much does demand drop?",
    questionNote:
      'It tracks how sales volume responded to past price changes (price elasticity), and lets you simulate a new price to see the projected revenue impact.',
    // How it works: each stage of the pipeline, in order.
    // 'short' is the label on the home page receipt; 'tech' is the full version on the project page.
    pipeline: [
      { name: 'Generate', short: 'Python, Faker', tech: 'Python + Faker', text: 'Creates realistic daily sales for every store, menu item, and price.' },
      { name: 'Ingest', short: 'WebJobs, Blob', tech: 'Azure WebJobs + Blob Storage', text: 'A daily job uploads the raw files to Blob Storage with logging, then loads them into SQL.' },
      { name: 'Store', short: 'Azure SQL', tech: 'Azure SQL Database', text: 'Tables for stores, menu items, prices, and daily sales, modeled with SQLAlchemy.' },
      { name: 'Analyze', short: 'FastAPI', tech: 'FastAPI on Azure App Service', text: 'Measures how sales volume responds to price changes and serves the results through API endpoints.' },
      { name: 'Show', short: 'Streamlit', tech: 'Streamlit', text: 'A live dashboard where you can simulate a price change and see the projected revenue impact.' },
    ],
    // What the dashboard actually shows: real screenshots with a one-line takeaway each
    screenshots: [
      {
        src: 'projects/wednesdays-burger.png',
        alt: 'Dashboard for the Dvinci Burger: price stepped up from $7.99 to $13.31 while monthly orders fell from about 105 to about 50. Average elasticity -0.98.',
        lead: 'Dvinci Burger: average elasticity -0.98',
        caption: 'Orders drop after each price increase, but not enough to cancel out the higher price, so revenue about breaks even.',
      },
      {
        src: 'projects/wednesdays-soda.png',
        alt: 'Dashboard for Soda: price stepped up from $1.45 to $2.38 while monthly orders stayed around 80 to 100. Average elasticity -0.20.',
        lead: 'Soda: average elasticity -0.20',
        caption: 'People keep buying it as the price climbs, so the increases mostly turned into revenue.',
      },
    ],
    // What went wrong, in my own words
    fixes: [
      {
        title: 'Prices that did nothing',
        text: 'My first elasticities came out positive, as if raising prices made people buy more. The fake sales were spread randomly, so price had no effect. I rebuilt the generator so higher prices actually lower orders.',
      },
      {
        title: 'SQL Server fighting my data',
        text: 'SQL Server rejected the IDs I generated and rounded every price to a whole number. I turned off auto-numbering and switched prices to decimals.',
      },
      {
        title: 'Azure surprises',
        text: 'My student subscription blocked most regions, the free database falls asleep (so the first click always failed until I added a retry), and I committed a database password early on. I moved secrets into environment variables and rotated the keys.',
      },
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'pyodbc', 'Faker', 'Azure App Service', 'Azure WebJobs', 'Azure SQL Database', 'Azure Blob Storage', 'Streamlit'],
  },

]
