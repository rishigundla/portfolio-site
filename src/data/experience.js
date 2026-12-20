// Bullets and dates word for word from profiles/naukri.md (approved by Rishi, 2026-12-20).
// Skills per job confirmed by Rishi in the v3 review.
export const experience = [
  {
    company: 'Nutanix',
    roles: [
      {
        title: 'Senior Business Intelligence Engineer',
        dates: 'Apr 2024 to Present',
        visible: 'all',
        bullets: [
          'Built Medallion pipelines on Databricks with PySpark and Spark Declarative Pipelines, with batch and streaming ingestion through Auto Loader on ADLS and Lakeflow Connect CDC, deployed through CI/CD with Databricks Asset Bundles and Git.',
          'Modeled star schemas with Gold fact and dimension tables in SQL, tracked SCD Type 2 history, and defined a semantic layer of governed KPIs as Unity Catalog Metric Views reused across AI/BI Dashboards and Genie Agents.',
          'Enforced data quality checks with pipeline expectations, quarantine tables, and SQL alerts for failed or late loads.',
          'Implemented governance with role based access control (RBAC), attribute based access control, row level security, column masking, and Unity Catalog lineage and metadata.',
          'Optimized performance and cost with Liquid Clustering, Predictive Optimization, Photon, SQL query tuning, and Spark skew and shuffle tuning.',
          'Prototyped and standardized an enterprise dashboard design system in Figma for Power BI and Tableau, ensuring visual consistency and adoption of BI assets across business units.',
          'Developed and delivered Power BI and Tableau dashboards for multiple business units, partnering with Sales, Finance, Product, and Operations stakeholders on requirements gathering and deep dive data analytics solutions.',
          'Delivered AI/BI Dashboards and Genie Agents for conversational analytics (natural language to SQL), validated with benchmark questions and trusted SQL, and curated Unity Ontology so leaders got governed answers in Genie One.',
          'Managed Tableau Server content, including permissions, row level security, published data sources, and extract refresh schedules, while tuning workbook performance and running root cause analysis on extract failures.',
          'Led data literacy upskilling through Tableau knowledge sessions and documented standards for dashboard design, naming, and calculated fields, fostering a culture of self service analytics and data driven thinking.',
          'Accelerated delivery with AI assisted development using Claude Code, Cursor AI, and MCP integrations.',
        ],
      },
    ],
    skills: ['Databricks', 'PySpark', 'SQL', 'Unity Catalog', 'Power BI', 'Tableau', 'Genie Agents'],
  },
  {
    company: 'phData',
    roles: [
      {
        title: 'Analytics Consultant',
        dates: 'Apr 2023 to Apr 2024',
        visible: 2,
        bullets: [
          'Delivered Tableau and Power BI consulting engagements, guiding clients from requirements to prototypes and dashboards.',
          'Developed SQL queries and Tableau Prep flows for data cleansing and data preparation, and diagnosed performance and deployment issues.',
          'Built Power BI data models with DAX and Power Query, and recommended best practices to optimize models and reports.',
          'Led weekly status reports and working sessions to set client expectations, gather feedback, and refine the backlog.',
        ],
      },
    ],
    skills: ['Tableau', 'Tableau Prep', 'Power BI', 'DAX', 'Power Query', 'SQL'],
  },
  {
    company: 'ScatterPie Analytics',
    roles: [
      {
        title: 'Data Analyst',
        dates: 'Jan 2022 to Apr 2023',
        visible: 2,
        bullets: [
          'Designed and monitored ETL workflows in Alteryx and Tableau Prep to automate recurring client reporting.',
          'Used SQL to analyze large datasets and surface trends and patterns, shared through clear visualizations.',
          'Developed custom Tableau dashboards for enterprise clients, delivering insights that improved business outcomes.',
          'Mentored junior analysts and interns on Tableau, Alteryx, SQL, and data analysis best practices.',
        ],
      },
      {
        title: 'Junior Data Analyst',
        dates: 'Aug 2021 to Jan 2022',
        visible: 2,
        bullets: [
          'Designed Tableau dashboards for clients to deliver insights and support process improvement.',
          'Analyzed large datasets to identify trends and patterns, shared with clients through clear visualizations.',
        ],
      },
    ],
    skills: ['Tableau', 'Tableau Prep', 'Alteryx', 'SQL'],
  },
  {
    company: 'Media.net',
    roles: [
      {
        title: 'Research Analyst',
        dates: 'Aug 2020 to Aug 2021',
        visible: 2,
        bullets: [
          'Tracked publisher monetization and ad performance across US, UK, and CA markets on impressions, views, CTR, cost per impression, cost per click, revenue per impression, and revenue per click.',
          'Optimized keyword selection by ranking keywords on revenue per click and CTR, retaining the best performers to raise revenue yield across contextual and programmatic advertising.',
          'Ran A/B tests on ad templates and selected winning layouts on revenue per impression, not clicks alone.',
          'Built weekly and monthly performance reports and ad hoc analyses with SQL and internal dashboards covering revenue, KPIs, and goal tracking across multiple industry verticals.',
        ],
      },
    ],
    skills: ['SQL', 'A/B Testing', 'KPI Reporting', 'Ad Monetization'],
  },
]
