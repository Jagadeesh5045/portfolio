export interface TitleLink {
  label: string;
  url: string;
}

export interface Title {
  id: string;
  name: string;
  tagline: string;
  description: string;
  year: string;
  badge: string;
  tags: string[];
  metrics: string[];
  links: TitleLink[];
  art: string;
}

export interface Row {
  id: string;
  title: string;
  subtitle: string;
  items: Title[];
}

export const HERO: Title = {
  id: 'code-sage-ai',
  name: 'Code Sage AI',
  tagline: 'An agentic RAG assistant that reads codebases and answers with receipts.',
  description:
    'My MSc dissertation (Jan to Apr 2026): an LLM-powered RAG system for code understanding. Hybrid retrieval combining BM25, vector search and reciprocal rank fusion. Data pipelines for ingestion, chunking and embedding. Flask APIs serving answers. Evaluated on precision, recall, latency and groundedness, with hallucination detection baked in.',
  year: '2026',
  badge: 'Dissertation',
  tags: ['Python', 'Flask', 'ChromaDB', 'NLP', 'SQL'],
  metrics: [
    'Hybrid retrieval: BM25 plus vectors plus RRF',
    'Evaluated on precision, recall, latency, groundedness',
    'Hallucination detection built in',
  ],
  links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/code-sage-ai' }],
  art: 'linear-gradient(135deg, #160a2e 0%, #3b0a1e 55%, #7f1d1d 100%)',
};

export const ROWS: Row[] = [
  {
    id: 'data-analytics',
    title: 'Trending Now',
    subtitle: 'Data analytics: pipelines, models and dashboards',
    items: [
      {
        id: 'outpatient-dna-analytics',
        name: 'outpatient-dna-analytics',
        tagline: 'Missed appointments you can see coming, with reasons you can act on.',
        description:
          'Health-sector flagship pairing data analytics with AI: a synthetic outpatient appointment pipeline into a SQLite warehouse, with data-quality checks quarantining 75 rows before 10,500 appointments are loaded. SQL analytics show 15.2% of appointments ended as a DNA (did not attend), orthopaedics highest at 18.9%, no reminder at 19.8% against 11.8% after a phone reminder, patients with 3 or more previous DNAs missing at 48.2% against 9.1% with none, and the most deprived quintile at 19.4% against 10.9% for the least deprived. At 20 minutes a slot, the 1,599 missed appointments represent 533.0 wasted clinic hours. A Gradient Boosting DNA-risk model (ROC-AUC 0.698) ranks the reminder queue so the riskiest 10% of appointments holds 28.8% of all DNAs, each high-risk appointment comes with plain-English reasons, and a briefing has all 11 claims and 27 numbers verified before it goes out. 12 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'Outpatient DNA analytics'],
        metrics: ['10,500 appointments loaded, 75 quarantined', 'DNA 15.2%, orthopaedics 18.9%', 'ROC-AUC 0.698, top-decile capture 28.8%'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/outpatient-dna-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #082f2e 0%, #0f766e 55%, #f59e0b 100%)',
      },
      {
        id: 'payment-recovery-analytics',
        name: 'payment-recovery-analytics',
        tagline: 'Failed payments worth chasing first, with reasons you can act on.',
        description:
          'Finance-sector flagship pairing data analytics with AI: a synthetic failed-payment pipeline into a SQLite warehouse, with data-quality checks quarantining 75 rows before 10,000 attempts are loaded. SQL analytics show 36.40% of failed payments recovered overall, authentication_required failures recovering at 57.40% against 16.78% for do_not_honour, first retries at 44.19% against 21.62% on the fourth retry, and direct debit at 44.49% against 32.57% for card. A Gradient Boosting recovery model (ROC-AUC 0.687) ranks the recovery queue so the top 10% of scores holds 15.82% of all recoveries, each payment comes with plain-English recovery reasons, and a briefing has all 12 of its numbers verified before it goes out. 8 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'Payment analytics'],
        metrics: ['10,000 attempts loaded, 75 quarantined', 'Recovery 36.40%, authentication 57.40%', 'ROC-AUC 0.687, top-decile capture 15.82%'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/payment-recovery-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #111827 0%, #065f46 55%, #f59e0b 100%)',
      },
      {
        id: 'ed-flow-analytics',
        name: 'ed-flow-analytics',
        tagline: 'Four-hour breaches you can see coming, with reasons you can act on.',
        description:
          'Health-sector flagship pairing data analytics with AI: a synthetic emergency department attendance pipeline into a SQLite warehouse, with data-quality checks quarantining 75 rows before 9,000 attendances are loaded. SQL analytics show 33.7% of attendances breached the 4-hour standard, triage category 5 patients breaching at 73.9% against 0.7% for category 1, mental health the highest-breach complaint at 57.9%, and the evening band riskiest at 45.4%. A Gradient Boosting breach-risk model (ROC-AUC 0.897) ranks the queue so the riskiest 10% of attendances holds 27.3% of all breaches, each high-risk attendance comes with plain-English reasons, and a management briefing has all 10 of its numbers verified before it goes out. 8 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'Health analytics'],
        metrics: ['9,000 attendances loaded, 75 quarantined', 'Breach 33.7%, triage 5 at 73.9%', 'ROC-AUC 0.897, top-decile capture 27.3%'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/ed-flow-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #1a0533 0%, #7c2d12 55%, #38bdf8 100%)',
      },
      {
        id: 'aml-alert-analytics',
        name: 'aml-alert-analytics',
        tagline: 'AML alerts you can rank, with reasons an analyst can use.',
        description:
          'Finance-sector flagship pairing data analytics with AI: a synthetic anti-money-laundering alert pipeline into a SQLite warehouse, with data-quality checks quarantining 75 rows before 10,000 alerts are loaded. SQL analytics show 17.1% of alerts confirmed suspicious, the large transaction rule riskiest at 22.2%, high risk tier customers at 32.9% against 12.3% for low tier, and alerts of £50,000 or more at 33.9%. A Gradient Boosting triage model (ROC-AUC 0.727) ranks the analyst queue so the riskiest 10% of alerts holds 27.0% of all confirmed-suspicious cases, each top alert comes with plain-English reasons, and a management briefing has all 10 of its numbers verified before it goes out. 8 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'AML analytics'],
        metrics: ['10,000 alerts loaded, 75 quarantined', 'Confirmed suspicious 17.1%, riskiest rule 22.2%', 'ROC-AUC 0.727, top-decile capture 27.0%'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/aml-alert-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #111827 0%, #7c2d12 55%, #eab308 100%)',
      },
      {
        id: 'readmission-risk-analytics',
        name: 'readmission-risk-analytics',
        tagline: 'Readmissions you can see coming, with reasons you can act on.',
        description:
          'Health-sector flagship pairing data analytics with AI: a synthetic hospital discharge pipeline into a SQLite warehouse, with data-quality checks quarantining 75 rows before 8,000 discharges are loaded. SQL analytics show 17.0% of patients readmitted within 30 days, heart failure the highest-risk condition at 21.1%, and patients with 3 or more prior admissions readmitted at 31.6% against 9.8% with none. A Gradient Boosting readmission-risk model (ROC-AUC 0.706) ranks the follow-up queue so the riskiest 10% of patients holds 23.8% of all readmissions, each high-risk patient comes with plain-English reasons, and a management briefing has all 10 of its numbers verified before it goes out. 8 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'Health analytics'],
        metrics: ['8,000 records loaded, 75 quarantined', 'Readmission 17.0%, heart failure 21.1%', 'ROC-AUC 0.706, top-decile capture 23.8%'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/readmission-risk-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #0c1a2e 0%, #155e75 55%, #f59e0b 100%)',
      },
      {
        id: 'fraud-signal-analytics',
        name: 'fraud-signal-analytics',
        tagline: 'Fraud you can rank, with reasons you can read.',
        description:
          'Finance-sector flagship pairing data analytics with AI: a synthetic card-transaction pipeline into a SQLite warehouse, with 10 data-quality checks quarantining 75 rows before 12,000 transactions are loaded. SQL analytics show online as the riskiest channel at 11.20% fraud, electronics the riskiest category at 11.68%, and night-time fraud at 10.74% against 5.66% in the day. A Gradient Boosting fraud-risk model (ROC-AUC 0.8203) ranks the review queue so the riskiest 10% of transactions holds 52.8% of all fraud, each top alert comes with plain-English reasons, and a management briefing has all 12 of its numbers verified before it goes out. 7 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'Fraud analytics'],
        metrics: ['12,000 records loaded, 75 quarantined', 'Fraud 5.92%, £102,154.48 fraud value', 'ROC-AUC 0.8203, top-decile capture 52.8%'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/fraud-signal-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #0b1220 0%, #1e40af 45%, #ca8a04 100%)',
      },
      {
        id: 'care-wait-analytics',
        name: 'care-wait-analytics',
        tagline: 'Waiting lists you can trust, with an early warning for breaches.',
        description:
          'Health-sector flagship pairing data analytics with AI: a synthetic elective referral pipeline into a SQLite warehouse, with 10 data-quality checks quarantining 75 rows before 6,000 waiting-list records are loaded. SQL analytics show a median wait of 97 days and a 26.4% breach rate against the 18-week target, and a Gradient Boosting breach-risk model (ROC-AUC 0.8516) flags the patients most likely to breach. A management briefing has every number verified against the warehouse before it goes out. 5 tests green.',
        year: '2026',
        badge: 'Flagship',
        tags: ['Python', 'SQL', 'SQLite', 'Scikit-learn', 'Health analytics'],
        metrics: ['6,000 records loaded, 75 quarantined', 'Median wait 97 days, breach 26.4%', 'Breach-risk ROC-AUC 0.8516'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/care-wait-analytics',
          },
        ],
        art: 'linear-gradient(135deg, #082f2e 0%, #0f766e 55%, #38bdf8 100%)',
      },
      {
        id: 'index-tuning-lab',
        name: 'index-tuning-lab',
        tagline: 'Slow queries, fixed with proof instead of guesses.',
        description:
          'SQL query tuning lab over a seeded, skewed e-commerce orders database (120,000 orders, 222,087 order items, 120,000 payments): five named reporting queries run first with no secondary indexes, then again after six designed composite, covering and partial indexes. Every plan moves from SCAN to SEARCH USING COVERING INDEX and every result is checked byte-identical to baseline. Customer history drops from 7.48 ms to 0.04 ms and the pending-payments queue from 9.81 ms to 0.06 ms, while the two aggregate reports gain an honest 2x or so because summing a quarter of line items is work no index removes. The cost side is measured too: 19,604 KB of index storage and a 5,000-order insert batch at 62 ms with indexes vs 20 ms without. Three rewrite traps are demonstrated with wrong and right forms, including NOT IN over a nullable column returning 0 customers who never ordered where NOT EXISTS returns the true 1,200. 9 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['SQL', 'SQLite', 'Python', 'Query tuning'],
        metrics: ['120,000 orders, 5 workload queries', 'Customer history 7.48 ms to 0.04 ms, results identical', 'NOT IN trap: 0 vs true 1,200'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/index-tuning-lab',
          },
        ],
        art: 'linear-gradient(135deg, #111827 0%, #065f46 55%, #a3e635 100%)',
      },
      {
        id: 'service-desk-kpi',
        name: 'service-desk-kpi',
        tagline: 'Support KPIs a manager can actually check.',
        description:
          'Service desk KPI analytics in pure Python and SQL: a seeded 180-day ticket dataset (1,970 tickets) loaded into SQLite and measured with a named SQL KPI suite covering SLA breaches, first response against target, resolution by priority, team workload, backlog ageing, CSAT and reopen rates. The run shows a 19.8% breach rate (379 of 1,914 closed tickets), 95.43% of first responses inside target, CSAT of 3.98/5, and 33 of 56 open tickets already over 7 days old. Results render as a Markdown KPI board plus one CSV extract per query, and reconciliation tests check that monthly volume, backlog buckets and channel shares sum back to the totals. 11 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'SQL', 'SQLite', 'KPI reporting'],
        metrics: ['1,970 tickets over 180 days', 'SLA breach 19.8%, first response 95.43% in target', '56 open, 33 over 7 days old'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/service-desk-kpi',
          },
        ],
        art: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #22d3ee 100%)',
      },
      {
        id: 'cdc-ledger',
        name: 'cdc-ledger',
        tagline: 'A change stream you can replay without breaking the warehouse.',
        description:
          'Change data capture pipeline for an orders ledger, in pure Python standard library with SQLite: watermark extraction, data-contract validation with quarantine, applied-sequence deduplication, delete tombstones that keep history, and schema v1 to v2 evolution defaulted rather than rejected. On the seeded stream, 1,753 events were read, 1,700 applied, 50 duplicates skipped and 3 invalid events quarantined, leaving 1,120 current orders and £136,381.06 in revenue, reconciled in code as read = applied + duplicates + quarantined. Re-running the full stream applies 0 new events. 8 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'SQLite', 'CDC', 'Data pipelines'],
        metrics: ['1,753 events read, 1,700 applied', '50 duplicates skipped, replay applies 0', '1,120 current orders, £136,381.06 revenue'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/cdc-ledger',
          },
        ],
        art: 'linear-gradient(135deg, #082f2e 0%, #0e7490 55%, #a3e635 100%)',
      },
      {
        id: 'price-elasticity-lab',
        name: 'price-elasticity-lab',
        tagline: 'The obvious elasticity estimate is wrong. This shows by how much.',
        description:
          'Price elasticity estimation built around confounding, in Python and NumPy: seeded retail demand over 104 weeks in 3 categories with known true elasticities (-0.9, -1.7, -2.4), where promotions lift demand and coincide with discounts. A naive log-log regression misses by 1.396 on average; controlling for promotion and seasonality cuts the error to 0.116, with 400-resample bootstrap intervals per category and a bounded revenue what-if reported with its limits. 6 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'NumPy', 'Statistics', 'Causal thinking'],
        metrics: ['Naive error 1.396, controlled 0.116', 'Error cut 91.7% by controlling for promo', '6 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/price-elasticity-lab',
          },
        ],
        art: 'linear-gradient(135deg, #052e16 0%, #15803d 55%, #facc15 100%)',
      },
      {
        id: 'calibration-lab',
        name: 'calibration-lab',
        tagline: 'A risk model judged on its probabilities, not just its ranking.',
        description:
          'Readmission risk modelling built around calibration, in Python and NumPy with no ML framework: logistic regression trained by gradient descent on 3,000 synthetic discharges, Platt and isotonic calibrators fitted on the validation split only and selected by log loss (isotonic test log loss 0.6491 against Platt 0.4390), a cost-based threshold of 0.11 that cut test cost to £19,710 from £41,280 at the default 0.5, and a slice audit finding the 2+ prior admissions group worst by Brier at 0.182. Test ROC-AUC 0.8027, ECE 0.0497 to 0.0414 after calibration. 8 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'NumPy', 'ML evaluation', 'Calibration'],
        metrics: ['Test ROC-AUC 0.8027, ECE 0.0414', 'Threshold 0.11, cost £19,710 vs £41,280', '8 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/calibration-lab',
          },
        ],
        art: 'linear-gradient(135deg, #1e1b4b 0%, #6d28d9 55%, #38bdf8 100%)',
      },
      {
        id: 'groundcheck',
        name: 'groundcheck',
        tagline: 'Which claims in this RAG answer are actually true?',
        description:
          'A groundedness and citation checker for RAG answers, in pure Python standard library: sentence and clause level claim splitting, token and bigram support scoring against the retrieved passages, exact number matching, a negation check for flips like never expiring, citation validation, and an answer, warn or abstain decision. On eight labelled cases over six support passages it passed all four grounded answers and flagged all four answers with planted hallucinations: precision 1.0, recall 1.0. 6 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'RAG', 'LLM evaluation', 'NLP'],
        metrics: ['Precision 1.0, recall 1.0', '4 of 4 hallucinations flagged', '6 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/groundcheck',
          },
        ],
        art: 'linear-gradient(135deg, #111827 0%, #7c2d12 55%, #f97316 100%)',
      },
      {
        id: 'sql-session-lab',
        name: 'sql-session-lab',
        tagline: 'Raw clickstream in, honest sessions and funnels out.',
        description:
          'Advanced SQL analytics over a seeded clickstream (6,965 events, 800 users, 92 days) in SQLite: gaps-and-islands sessionisation with a 30-minute timeout (2,207 sessions), a session funnel (2,207 view to 406 purchase, 18.4% conversion), 7-day moving-average revenue with window frames, purchase cohort retention, and a recursive-CTE calendar spine. Revenue reconciles three ways to £30,755.34, and a fixture test caught a real float-precision bug at the 30-minute boundary. 9 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['SQL', 'SQLite', 'Python', 'Window functions'],
        metrics: ['2,207 sessions, 18.4% conversion', 'Revenue £30,755.34 reconciled 3 ways', '9 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/sql-session-lab',
          },
        ],
        art: 'linear-gradient(135deg, #0f172a 0%, #0369a1 60%, #38bdf8 100%)',
      },
      {
        id: 'pipeline-pulse',
        name: 'pipeline-pulse',
        tagline: 'ETL with a heartbeat.',
        description:
          'ETL pipeline with data quality checks: Python ETL into a DuckDB warehouse, running 17 automated data-quality checks and quarantining 503 bad rows, with automated quality reports and a KPI dashboard.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'DuckDB', 'Data quality'],
        metrics: ['17 data-quality checks', '503 rows quarantined', 'DuckDB warehouse', 'KPI dashboard'],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/pipeline-pulse' }],
        art: 'linear-gradient(135deg, #1c1410 0%, #92400e 55%, #f59e0b 100%)',
      },
      {
        id: 'churn-x',
        name: 'churn-x',
        tagline: 'Churn prediction you can explain.',
        description:
          'Customer churn prediction with explainability: a Gradient Boosting model trained on around 5,000 synthetic telecom customers, evaluated with ROC-AUC and F1, with SHAP explanations and a what-if dashboard so the drivers behind each prediction can be inspected.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'Scikit-learn', 'Explainability'],
        metrics: ['Test ROC-AUC 0.839', 'Around 5,000 synthetic telecom customers', 'SHAP explanations', 'What-if dashboard'],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/churn-x' }],
        art: 'linear-gradient(135deg, #0a1628 0%, #1e3a8a 60%, #3b82f6 100%)',
      },
      {
        id: 'retail-warehouse',
        name: 'retail-warehouse',
        tagline: 'A warehouse that survives messy source files.',
        description:
          'Incremental star-schema warehouse load in pure Python and SQLite: SCD Type 2 customer and product history, deduplication with late corrections winning, quarantine for unresolvable orders, and a load manifest for reconciliation. Batch 1: 403 source rows to 400 facts with 1 quarantined; batch 2 adds 180 new orders, 8 movers and 3 price rises; re-runs are idempotent. 14 tests green, 580 fact orders, 460 completed orders, £50,029.15 revenue.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'SQL', 'SQLite', 'Data engineering'],
        metrics: ['580 fact orders', 'SCD Type 2 history', '14 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/retail-warehouse',
          },
        ],
        art: 'linear-gradient(135deg, #0a1f1a 0%, #0f766e 60%, #2dd4bf 100%)',
      },
      {
        id: 'saas-kpi-board',
        name: 'saas-kpi-board',
        tagline: 'The monthly KPI board, defined in SQL.',
        description:
          'SaaS subscription KPI analytics in Python, SQLite and SQL: a billing-shaped warehouse (714 customers, 5,246 snapshots, 18 months) and a named, tested SQL KPI suite covering MRR, logo and revenue churn, cohort retention, GRR and NRR, plan mix, and channel LTV, CAC and payback, generating an analyst report and CSV extracts. Latest month: MRR £48,824, 566 active customers, GRR 76.8% and NRR 95.2% at 12 months, Referral the strongest channel on LTV:CAC. 14 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'SQL', 'SQLite', 'KPI reporting'],
        metrics: ['MRR £48,824, 566 active', 'GRR 76.8%, NRR 95.2%', '14 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/saas-kpi-board',
          },
        ],
        art: 'linear-gradient(135deg, #0a1a2f 0%, #1d4ed8 60%, #38bdf8 100%)',
      },
      {
        id: 'experiment-lab',
        name: 'experiment-lab',
        tagline: 'Would you have shipped it? Prove it.',
        description:
          'A/B testing and experimentation statistics toolkit: two-proportion z-test, Bayesian A/B, CUPED variance reduction (34.9% on average order value), SPRT early stopping and a peeking audit on a realistic 4,000-user checkout experiment. Lift +1.84pp, p=0.0212, verdict: ship it. 13 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'Statistics', 'Experimentation'],
        metrics: ['Lift +1.84pp, p=0.0212', 'CUPED variance cut 34.9%', '13 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/experiment-lab',
          },
        ],
        art: 'linear-gradient(135deg, #1a1033 0%, #5b21b6 60%, #a78bfa 100%)',
      },
      {
        id: 'drift-guard',
        name: 'drift-guard',
        tagline: 'Train it, prove it, watch it in production.',
        description:
          'ML training, evaluation and deployment-readiness pipeline: 3-model bake-off with 5-fold CV (tuned logistic regression champion, CV ROC-AUC 0.9959), JSONL experiment registry, holdout model card (ROC-AUC 0.9954), PSI drift monitoring, and a FastAPI inference service. 8 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'Scikit-learn', 'FastAPI', 'MLOps'],
        metrics: ['Holdout ROC-AUC 0.9954', 'PSI drift monitoring', '8 tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/drift-guard',
          },
        ],
        art: 'linear-gradient(135deg, #06281f 0%, #065f46 60%, #34d399 100%)',
      },
      {
        id: 'mlops-credit',
        name: 'mlops-credit',
        tagline: 'A scoring model that watches itself in production.',
        description:
          'End-to-end MLOps for credit default prediction: a JSON model registry, a 90/10 canary deploy where the challenger is promoted only on +0.02 ROC-AUC, and PSI drift monitoring that retrains automatically when drift crosses threshold. 5,000 synthetic applicants, champion ROC-AUC 0.6886, canary kept the champion, drift on income (PSI 0.3773) and late payments (PSI 1.7022) triggered retraining to v3. 4 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'Scikit-learn', 'MLOps'],
        metrics: ['Champion ROC-AUC 0.6886', 'Canary kept the champion', 'Drift retrained to v3'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/mlops-credit',
          },
        ],
        art: 'linear-gradient(135deg, #052e22 0%, #065f46 55%, #f59e0b 100%)',
      },
      {
        id: 'ticket-triage',
        name: 'ticket-triage',
        tagline: 'Support tickets, triaged by AI.',
        description:
          'AI support-ticket triage: a FastAPI service that classifies tickets into 8 categories, scores priority with calibrated confidence, drafts auto-replies, and monitors drift via PSI.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'FastAPI', 'NLP'],
        metrics: ['8 ticket categories', 'Calibrated confidence scoring', 'Drift monitoring via PSI'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/ticket-triage',
          },
        ],
        art: 'linear-gradient(135deg, #230a3e 0%, #6d28d9 60%, #a78bfa 100%)',
      },
      {
        id: 'weekly-ai-builds',
        name: 'Weekly AI Builds',
        tagline: 'One real project, every week.',
        description:
          'A running series of real-world mini projects, rotating across data analytics, data engineering, SQL, machine learning and AI engineering. Every build ships with code and a writeup.',
        year: '2026',
        badge: 'Series',
        tags: ['Python', 'LLMs', 'ML', 'SQL'],
        metrics: ['New build every week', 'Rotating focus areas', 'Code plus writeup each time'],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/AI-builds' }],
        art: 'linear-gradient(135deg, #0b0f19 0%, #1f2937 60%, #6b7280 100%)',
      },
    ],
  },
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    subtitle: 'LLM systems, RAG and evaluation',
    items: [
      HERO,
      {
        id: 'agent-toolguard',
        name: 'agent-toolguard',
        tagline: 'The model proposes the tool call. Code decides if it runs.',
        description:
          'A policy firewall between an LLM agent and its tools, in pure Python standard library: every proposed tool call is checked before it executes, covering argument schema, path traversal (including double-encoded forms), SSRF targets such as the cloud metadata address, destructive SQL, shell injection, refund approval limits, duplicate calls and per-session budgets. Each call is routed to allow, human approval or deny with machine-readable reason codes, and written to a hash-chained audit log where editing an earlier record breaks verification. On 43 labelled cases (12 benign, 4 approval, 27 attacks and malformed calls) every verdict matched policy intent with 0 false positives, at a mean check latency of 0.028 ms. 14 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'LLM agents', 'Guardrails', 'Security'],
        metrics: ['43 labelled cases, all routed correctly', '0 false positives on benign work', 'Mean check latency 0.028 ms'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/agent-toolguard',
          },
        ],
        art: 'linear-gradient(135deg, #1a0b2e 0%, #6d28d9 55%, #f59e0b 100%)',
      },
      {
        id: 'rag-eval-lab',
        name: 'rag-eval-lab',
        tagline: 'An evaluation harness for measuring retrieval quality.',
        description:
          'An evaluation harness for RAG systems: hybrid retrieval (BM25 plus vector plus RRF) scored on precision@k, recall@k and groundedness, with an eval dashboard for tracking retrieval quality. On a constructed adversarial set it records precision@k 0.3889, recall@k 0.9583 and groundedness 0.9722.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'RAG', 'Evaluation'],
        metrics: ['Precision@k 0.3889', 'Recall@k 0.9583', 'Groundedness 0.9722 on an adversarial set', 'Eval dashboard'],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/rag-eval-lab' }],
        art: 'linear-gradient(135deg, #04211f 0%, #0f4c44 55%, #14b8a6 100%)',
      },
      {
        id: 'disagreement-measurement',
        name: 'Disagreement Measurement',
        tagline: 'When the judge and the verifier disagree.',
        description:
          'Ran an LLM judge and a deterministic verifier over the same 20 citations. The judge passed 11, the verifier passed 8, and they disagreed on 3. Every disagreement was a case the judge passed but the verifier rejected. Small experiment, sharp lesson: never trust a single guard.',
        year: '2026',
        badge: 'Experiment',
        tags: ['Python', 'LLM evals', 'Statistics'],
        metrics: [
          '20 citations tested',
          'Judge passed 11, verifier passed 8',
          '3 disagreements found',
          '19 automated checks green',
        ],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/AI-builds' }],
        art: 'linear-gradient(135deg, #2a0808 0%, #7c2d12 60%, #c2410c 100%)',
      },
      {
        id: 'chunk-bench',
        name: 'chunk-bench',
        tagline: 'Seven chunking strategies, one winner.',
        description:
          'RAG chunking benchmark: scores 7 chunking strategies (fixed-size, sentence-aware, heading-aware) on 24 gold questions using recall at k, MRR, and context precision, with 20 unit tests.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'RAG', 'Benchmarking'],
        metrics: ['7 chunking strategies', '24 gold questions', '20 unit tests green'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/projects/chunk-bench',
          },
        ],
        art: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 60%, #8b5cf6 100%)',
      },
      {
        id: 'rag-router',
        name: 'rag-router',
        tagline: 'The right retrieval path for every query.',
        description:
          'Hybrid query router for RAG: a scikit-learn classifier routes each query to vector search, BM25, or NL-to-SQL over a DuckDB warehouse. Routing accuracy 0.926 on a 54-query eval, keyword recall@5 1.000, SQL answers 30/30 exact, with latency/quality trade-off evals and a FastAPI ask endpoint.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'RAG', 'Scikit-learn', 'FastAPI', 'DuckDB'],
        metrics: ['Routing accuracy 0.926', 'SQL answers 30/30 exact', 'Keyword recall@5 1.000'],
        links: [
          {
            label: 'View on GitHub',
            url: 'https://github.com/Jagadeesh5045/AI-builds/tree/main/flagship/rag-router',
          },
        ],
        art: 'linear-gradient(135deg, #1f0a14 0%, #9d174d 60%, #f472b6 100%)',
      },
      {
        id: 'cascade-cost-router',
        name: 'cascade-cost-router',
        tagline: 'Cheap model first, frontier model only when it earns it.',
        description:
          'An LLM routing cascade: queries start on a cheap model and escalate to a frontier model only when confidence is low. On a 50-case fixture the cascade scored 100% accuracy against 52% for the cheap model alone, at a cost 50.7% lower than sending everything to the frontier model. 14 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'LLMs', 'Routing', 'Cost optimisation'],
        metrics: ['Accuracy 100% vs 52% cheap-only', 'Cost 50.7% below frontier-only', '14 tests green'],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/AI-builds' }],
        art: 'linear-gradient(135deg, #111827 0%, #065f46 55%, #fbbf24 100%)',
      },
      {
        id: 'llmon-privilege-guard',
        name: 'llmon-privilege-guard',
        tagline: 'Untrusted text stays data, never instructions.',
        description:
          'A privilege guard for LLM pipelines: content pulled from untrusted sources is fenced off so injected instructions inside it cannot steer the model. In testing, the guarded pipeline followed 0 of 4 injected instructions where a naive pipeline followed all 4, and preserved the underlying facts 8 of 8. 17 tests green.',
        year: '2026',
        badge: 'Project',
        tags: ['Python', 'LLM security', 'Prompt injection', 'Guardrails'],
        metrics: ['Injections followed 0 of 4 guarded', '4 of 4 followed without the guard', 'Facts preserved 8 of 8', '17 tests green'],
        links: [{ label: 'View on GitHub', url: 'https://github.com/Jagadeesh5045/AI-builds' }],
        art: 'linear-gradient(135deg, #1e293b 0%, #7c2d12 55%, #fb923c 100%)',
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing and Research',
    subtitle: 'articles, papers and open threads',
    items: [
      {
        id: 'care-wait-article',
        name: 'Waiting List Analytics Article',
        tagline: 'Every number in the briefing, verified.',
        description:
          'I Built a Waiting List Analytics System, Then Made the AI Prove Every Number It Wrote. The write-up of the care-wait-analytics flagship: 6,075 raw rows, 75 quarantined, 6,000 clean, median wait 97 days, 26.4% breach rate, breach-risk ROC-AUC 0.8516, and a generated briefing verified to 0 ungrounded numbers. Published on Medium in November 2026.',
        year: '2026',
        badge: 'Article',
        tags: ['Health analytics', 'Data quality', 'Technical writing'],
        metrics: ['Median wait 97 days, breach 26.4%', 'Breach-risk ROC-AUC 0.8516', '0 ungrounded numbers'],
        links: [
          {
            label: 'Read on Medium',
            url: 'https://medium.com/@padalajagadeesh578/i-built-a-waiting-list-analytics-system-then-made-the-ai-prove-every-number-it-wrote-e8f1aedb370b',
          },
        ],
        art: 'linear-gradient(135deg, #082f2e 0%, #0f766e 55%, #38bdf8 100%)',
      },
      {
        id: 'rag-evals-article',
        name: 'RAG Evals Article',
        tagline: 'Results table plus code, no hand-waving.',
        description:
          'An article on evaluating RAG systems and catching hallucinations, with a real results table and working code. Published on Medium and submitted to Towards Data Science.',
        year: '2026',
        badge: 'Article',
        tags: ['RAG', 'Evaluation', 'Technical writing'],
        metrics: ['Real results table', 'Working code included', 'Submitted to Towards Data Science'],
        links: [
          {
            label: 'Read on Medium',
            url: 'https://medium.com/@padalajagadeesh578/title-i-built-a-rag-system-that-cites-its-sources-the-evals-taught-me-more-than-the-build-5996da7ac7c9',
          },
        ],
        art: 'linear-gradient(135deg, #03211f 0%, #0f766e 55%, #2dd4bf 100%)',
      },
      {
        id: 'judge-verifier-paper',
        name: 'Judge vs Verifier Paper',
        tagline: 'Measuring disagreement, formally.',
        description:
          'Research paper in progress on measuring disagreement between LLM judges and deterministic verifiers, building on the disagreement-measurement experiment. Title locked with my Aston supervisor.',
        year: '2026',
        badge: 'In progress',
        tags: ['LLM evals', 'Research'],
        metrics: ['Experiment complete', 'Title locked with supervisor'],
        links: [],
        art: 'linear-gradient(135deg, #101014 0%, #3f3f46 60%, #71717a 100%)',
      },
      {
        id: 'decoding-ai-thread',
        name: 'Decoding AI Exchange',
        tagline: 'Open technical debate, in public.',
        description:
          'An ongoing technical exchange on hallucination guards and eval design with the Decoding AI publication on Medium, including a follow-up reply with real experiment numbers.',
        year: '2026',
        badge: 'Discussion',
        tags: ['RAG', 'Hallucination guards'],
        metrics: ['Public thread', 'Real numbers shared'],
        links: [
          {
            label: 'Read the thread',
            url: 'https://medium.com/@padalajagadeesh578/built-it-ran-both-guards-over-the-same-20-citations-the-judge-passed-11-the-deterministic-96548b47f5c2',
          },
        ],
        art: 'linear-gradient(135deg, #1a1a1e 0%, #52525b 60%, #a1a1aa 100%)',
      },
    ],
  },
  {
    id: 'experience',
    title: 'Experience',
    subtitle: 'where the work happened',
    items: [
      {
        id: 'promo-it',
        name: 'PROMO IT Solutions',
        tagline: 'Python Developer, Remote, London.',
        description:
          'Apr 2023 to Apr 2025. Built and maintained backend services and REST APIs in production as a Python developer on a remote team.',
        year: '2023 to 2025',
        badge: 'Role',
        tags: ['Python', 'REST APIs', 'Backend'],
        metrics: ['2 years in production', 'Remote team, London'],
        links: [],
        art: 'linear-gradient(135deg, #08080a 0%, #27272a 60%, #52525b 100%)',
      },
      {
        id: 'kpit',
        name: 'KPIT',
        tagline: 'Trainee, on-site, Pune.',
        description:
          'Dec 2023 to Mar 2024. Trainee apprenticeship completed on-site in Pune, alongside remote Python developer work in different working hours.',
        year: '2023 to 2024',
        badge: 'Role',
        tags: ['Training', 'Engineering'],
        metrics: ['On-site in Pune'],
        links: [],
        art: 'linear-gradient(135deg, #141210 0%, #44403c 60%, #78716c 100%)',
      },
      {
        id: 'aston',
        name: 'Aston University',
        tagline: 'MSc Artificial Intelligence, Birmingham.',
        description:
          'Apr 2025 to Apr 2026. Dissertation: Code Sage AI, an agentic RAG code assistant with hybrid retrieval and hallucination detection.',
        year: '2025 to 2026',
        badge: 'Education',
        tags: ['AI', 'RAG', 'Dissertation'],
        metrics: ['MSc Artificial Intelligence'],
        links: [],
        art: 'linear-gradient(135deg, #0a1230 0%, #1e40af 60%, #60a5fa 100%)',
      },
      {
        id: 'lpu',
        name: 'Lovely Professional University',
        tagline: 'B.Tech Computer Science and Engineering.',
        description:
          '2020 to 2024, India. Graduated with CGPA 8.3 out of 10. Foundation in computer science, software engineering and mathematics.',
        year: '2020 to 2024',
        badge: 'Education',
        tags: ['Computer Science'],
        metrics: ['CGPA 8.3 out of 10'],
        links: [],
        art: 'linear-gradient(135deg, #2a1602 0%, #92400e 60%, #f59e0b 100%)',
      },
    ],
  },
];

export const PROFILE = {
  name: 'Jagadeeswara Rao Padala',
  role: 'Data Analyst | AI Engineer',
  location: 'Birmingham, UK',
  photo: 'https://i.postimg.cc/2ywBFKPj/profile.jpg',
  email: 'Padalajagadeesh578@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jagadeesh5045/',
  github: 'https://github.com/Jagadeesh5045',
  medium: 'https://medium.com/@padalajagadeesh578',
  orcid: 'https://orcid.org/0009-0006-5399-4805',
  scholar: 'https://scholar.google.com/citations?user=Loygz-EAAAAJ',
  rightToWork: 'Graduate visa from December 2026, no sponsorship required.',
  bio: [
    'I am a data analyst and AI engineer in Birmingham, UK. I turn messy data into decisions: SQL and Python analysis, Power BI dashboards, and data pipelines with quality checks you can trust.',
    'Two years as a Python Developer building data pipelines, reporting workflows and backend services, then an MSc in Artificial Intelligence at Aston University. My Pipeline Pulse ETL runs 17 data-quality checks and quarantined 503 bad rows; my Churn-X churn model scores a test ROC-AUC of 0.839 with SHAP explanations.',
    'On the AI side, I build LLM systems that hold up under scrutiny: Code Sage AI, my agentic RAG dissertation project, and RAG Eval Lab, an evaluation harness whose retrieval hits a recall@k of 0.9583.',
    'I am looking for Data Analyst roles first, and AI Engineer roles too, anywhere in the UK. I am available immediately, with a Graduate visa from December 2026 and no sponsorship required.',
    'Every project here ships with code and numbers. Nothing is a mockup.',
  ],
  stats: [
    { value: '2+', label: 'Years as a Python Developer' },
    { value: '24', label: 'Daily AI experiments shipped' },
    { value: '20', label: 'Citations in the judge vs verifier study' },
    { value: 'MSc', label: 'Artificial Intelligence, Aston' },
  ],
  skills: [
    'SQL',
    'Advanced SQL (window functions, CTEs)',
    'SQL query tuning and index design',
    'Python',
    'Power BI',
    'Excel',
    'DuckDB',
    'Data engineering and ETL',
    'Change data capture (CDC)',
    'Service desk KPI reporting',
    'Fraud and risk analytics',
    'AML and financial crime analytics',
    'Payment recovery analytics',
    'Health analytics',
    'Outpatient DNA analytics',
    'Scikit-learn',
    'Flask and FastAPI',
    'LLM and RAG systems',
    'Natural Language Processing',
    'Evaluation and guardrails',
    'Agent tool-call guardrails',
    'TensorFlow',
    'PyTorch',
    'Hugging Face',
    'LangGraph',
    'ChromaDB',
    'MLOps',
    'Probability calibration',
    'Price elasticity and regression',
    'Docker',
    'AWS',
    'Spark',
  ],
};

export function findTitle(id: string): Title | undefined {
  for (const row of ROWS) {
    const found = row.items.find((t) => t.id === id);
    if (found) return found;
  }
  return undefined;
}
