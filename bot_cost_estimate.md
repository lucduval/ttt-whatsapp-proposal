# Cost Estimate: TTT WhatsApp AI Bot (2026 Ramp-Up)

Based on a highly conservative ramp-up model, starting from near-zero current usage (~100 messages/month) and steadily adopting the 15,000-strong client base through the end of the year, here is the projected monthly cost.

## 📈 Monthly Cost Projection (April – December 2026)

This table models a steady, monthly increase in user adoption as you introduce the bot to more of the 15k clients over the year.
* **Sessions:** We estimate an average of ~3.3 messages per 24-hour WhatsApp interaction "session".
* **WA API Cost:** Meta provides the first **1,000 user-initiated sessions per month for free**. Costs only kick in at ~$0.02 per session after that.
* **Infrastructure Base:** $45/mo covers Supabase Pro ($25) and Vercel Pro ($20) to ensure the bot stays awake 24/7.

| Month | Est. Messages | Est. Sessions | WA API Cost | AI Cost | Infra Base | Total Cost |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **April** | 100 | ~30 | $0.00 *(Free)* | $0.15 | $45.00 | **$45.15** |
| **May** | 500 | ~150 | $0.00 *(Free)* | $0.75 | $45.00 | **$45.75** |
| **June** | 1,000 | ~300 | $0.00 *(Free)* | $1.50 | $45.00 | **$46.50** |
| **July** | 2,500 | ~750 | $0.00 *(Free)* | $3.75 | $45.00 | **$48.75** |
| **August** | 5,000 | ~1,500 | $10.00 | $7.50 | $45.00 | **$62.50** |
| **September**| 10,000 | ~3,000 | $40.00 | $15.00 | $45.00 | **$100.00** |
| **October** | 20,000 | ~6,000 | $100.00 | $30.00 | $45.00 | **$175.00** |
| **November** | 35,000 | ~10,600 | $192.00 | $52.50 | $45.00 | **$289.50** |
| **December** | 50,000 | ~15,000 | $280.00 | $75.00 | $45.00 | **$400.00** |

---

## 💰 Cost Breakdown & Assumptions

### 1. Infrastructure Base ($45 / Month)
While you might theoretically run off minimal free tiers initially, professional infrastructure is strictly required for a client-facing WhatsApp integration:
* **Supabase Pro ($25/mo):** Ensures your database and edge functions (connecting to the AI and Meta Webhooks) never go to sleep. Free tiers pause after 1 week of inactivity, which would break the bot's ability to respond.
* **Vercel Pro ($20/mo):** Ensures the backend Next.js API routes and your admin dashboard remain fast, stable, and secure without restrictive serverless limits.

### 2. WhatsApp Business API Costs (Meta)
Meta charges per **24-hour conversation window**, not per message. 
* **The 1,000 Free Tier:** You get 1,000 free service (user-initiated) conversations *every single month*. As seen in the table above, this means your **WhatsApp fees are actually $0 entirely through July**.
* **Overage Rate:** Once you cross 1,000 sessions in a single month, it costs approximately ~$0.02 per conversation window block.

### 3. AI Processing Costs (LLMs)
Every message received by the bot triggers an API call that reads the user's message, some past context, and generates a reply.
* **Model Strategy:** Using optimized core models (like OpenAI's `GPT-4o-mini` or Anthropic's `Claude 3.5 Haiku`) keeps response times extremely fast and costs incredibly low.
* **Estimated Cost per Message:** ~$0.0015 (safely buffered to account for occasional larger context windows or memory retrieval).

## 💡 Summary Takeaways
1. **Extremely Cheap to Start:** For the first ~4 months, your only real expense is the fixed $45/mo infrastructure base. Meta and AI usage easily sit within free capacity limits or literally cost pennies.
2. **Predictable Scaling:** Even scaling by 500x from April to December, the total running cost remains tightly contained below $450/month because the infrastructure scales smoothly and you are leveraging fast, cost-efficient LLMs.
