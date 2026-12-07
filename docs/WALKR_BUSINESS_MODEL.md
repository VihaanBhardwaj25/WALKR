# WALKR — Business Model Blueprint

**What WALKR is:** an on-demand and subscription dog-walking service for urban India, delivered by trained, uniformed, GPS-tracked walkers who follow one standard procedure on every walk.

**The thesis:** Urban Company proved that Indian households will pay a premium for home services when the provider is vetted, trained, kitted and accountable to a platform rather than to themselves. Dog walking has the same shape as beauty or cleaning — recurring, done inside or at the doorstep of the home, high-trust, and currently served by an unorganised informal market — with one extra property that makes it better: it repeats every single day.

> Figures marked **(UC)** are Urban Company disclosures or reporting about Urban Company, with sources at the end. Every WALKR figure is a **modelled assumption** for planning, not observed data.

---

## Contents

1. [Summary](#1-summary)
2. [The Urban Company playbook, decoded](#2-the-urban-company-playbook-decoded)
3. [Hyperlocal micro-market density](#3-hyperlocal-micro-market-density)
4. [WALKR Certified — the trust engine](#4-walkr-certified--the-trust-engine)
5. [Unit economics and monetisation](#5-unit-economics-and-monetisation)
6. [Retention and subscription mechanics](#6-retention-and-subscription-mechanics)
7. [Add-ons and consumables](#7-add-ons-and-consumables)
8. [Competitive positioning](#8-competitive-positioning)
9. [Risks and mitigations](#9-risks-and-mitigations)
10. [90-day launch plan](#10-90-day-launch-plan)
11. [Sources](#11-sources)

---

## 1. Summary

| Lever | Urban Company | WALKR adaptation |
|---|---|---|
| Supply | Trained, kitted partners who are not employees | WALKR Certified walkers: police-verified, academy-trained, uniformed |
| Density | City → cluster → pin-code launches | 1.5 km radius micro-market cells, one cell at a time |
| Standard | Fixed SOPs, fixed price menu, rated per job | One per-walk SOP: photo check-in, live GPS, bathroom and water log, report card |
| Money | Commission on service value plus product sales | ~28% take on walks, a convenience fee on on-demand, subscriptions, add-ons |
| Retention | ~82% of NTV from repeat customers in FY25 **(UC)** | Daily walking plans with the same walker; target 80%+ month-2 subscriber retention |

**Prices at launch (Bengaluru, pre-GST):**

- On demand: ₹249 for 30 min, ₹329 for 45 min, ₹399 for 60 min.
- Monthly plans of 30-minute walks: Daily (1×/day) ₹5,999, Twice daily (2×/day) ₹10,999.

**Modelled economics:**

- A 45-minute on-demand walk leaves about ₹70 of contribution, roughly 20% of what the customer pays.
- A daily-plan subscriber leaves about ₹960 a month.
- At a ₹1,200 acquisition cost, payback takes about 5 weeks.

---

## 2. The Urban Company playbook, decoded

Urban Company did not win by listing more freelancers than anyone else. It won by owning the parts of the service a customer cannot judge before booking: who walks in, what they know, what they carry and what happens when it goes wrong. WALKR copies the six moves below.

1. **Managed supply, not a directory.** The customer books a service, not a person. The platform assigns, guarantees and replaces. Partners are independent, but they work to the platform's standard.
2. **Training as a moat.** Urban Company says it bears about 90% of the cost of partner training, has run it across 200+ training centres, and has invested ₹250 crore in training and skilling since 2014 **(UC)**. Training is repeated when a partner's rating drops, so it doubles as quality control.
3. **Standardised menu and price.** Fixed prices for fixed scopes remove haggling and make quality comparable from one job to the next.
4. **A commission tied to performance.** Commission is reported at about 25–30% of service value. It steps down for high-volume partners, and the beauty category's top slab was cut from 30% to 25% **(UC)**. The rate is a lever on partner behaviour, not just on revenue.
5. **Category density before city breadth.** Unit economics only work when partners spend their day serving, not travelling. Urban Company concentrates on dense urban clusters.
6. **Repeat-led growth.** About 82% of FY25 net transaction value came from repeat customers, up from about 76% in FY23, and was reported near 86% in Q1 FY26 **(UC)**. Acquisition money is spent once and recovered over many orders.

**Why dog walking fits better than most categories:** a haircut repeats monthly and a deep clean quarterly. A dog needs walking twice a day, every day. A category with built-in daily frequency turns Urban Company's repeat flywheel into a subscription.

---

## 3. Hyperlocal micro-market density

### 3.1 The unit: a 1.5 km radius cell

A walker has to reach a home in under 10 minutes on foot or bicycle. Anything longer means more time travelling than walking. So WALKR does not launch in Bengaluru. It launches in one **cell**: a 1.5 km radius around a park, about 7 km², which takes 15–20 minutes to walk across.

**Sizing a cell (modelled):**

| Input | Assumption | Result |
|---|---|---|
| Area | 1.5 km radius | ~7 km² |
| Household density | 9,000 households/km² (dense Bengaluru residential) | ~63,000 households |
| Dog-owning households | 6% | ~3,800 dogs |
| 12-month penetration | 10% of dogs as active customers | ~380 active dogs |
| Average walks per active dog | 1.4 a day (a mix of plans and on-demand) | ~530 walks a day |
| Walks per walker per day | 12 (two peak shifts) | **~45 walkers per mature cell** |

### 3.2 Choosing cells

Each candidate is scored 1–5 on six criteria. Cells scoring 22 or more out of 30 launch first.

1. **Dog density:** pet-store and vet-clinic footfall, and dog-friendly gated communities.
2. **Walkability:** shaded streets, at least one public park, and footpath quality.
3. **Housing type:** gated societies and apartment clusters. One security desk then gives access to dozens of dogs.
4. **Owner profile:** dual-income working households with long commutes.
5. **Supply pool:** a nearby walker labour pool, such as students, part-time workers and ex-security staff.
6. **Competitive gap:** how few organised walkers already serve the area.

**Bengaluru launch order:**

1. **Indiranagar.** Defence Colony park, the 100 Ft Road corridor and dense independent housing.
2. **HSR Layout.** Sector parks, many young professionals and a strong pet-retail presence.
3. **Koramangala.** Mixed housing, a high cluster of vet clinics, and it borders cells 1 and 2.

### 3.3 The density flywheel

```
More dogs in the cell ─► walkers batch back-to-back walks ─► less travel time
        ▲                                                         │
        │                                                         ▼
Better reliability and ◄── higher walker earnings per hour ◄── more walks per hour
same-walker continuity        and lower walker churn
```

### 3.4 Operating rules

- **Home zone.** Each walker is assigned to one cell and an 800 m home sub-zone. Subscription walks are scheduled into fixed slots in that sub-zone, so the walker does the same loop every morning and evening.
- **Slot batching.** Morning (6:00–10:00) and evening (17:00–21:00) slots are sold in 15-minute grains. The scheduler fills a walker's sequence by walking distance before opening slots elsewhere.
- **Waitlist instead of stretch.** Requests from outside a live cell go on a waitlist. They aren't served badly from far away. The waitlist count becomes the signal for which cell opens next.
- **Bench supply.** Each cell carries 15% extra certified walkers on standby for sick days, festival leave and surges.

### 3.5 Cell KPIs

| KPI | Target at month 6 |
|---|---|
| Walks per walker-hour in peak shifts | ≥ 1.4 |
| Travel time between walks | ≤ 8 min median |
| Fill rate (on-demand requests served within 30 min) | ≥ 92% |
| On-time pickup (within 5 min of the slot) | ≥ 95% |
| Same-walker continuity on plans | ≥ 85% of walks |
| Average walk rating | ≥ 4.8 / 5 |

---

## 4. WALKR Certified — the trust engine

Owners hand over a family member and a house key. Trust is the product. "WALKR Certified" is a badge a walker earns and can lose, and it is visible on every booking.

### 4.1 Vetting funnel (modelled conversion)

| Stage | What happens | Pass rate |
|---|---|---|
| Apply | App sign-up, location check against live cells | — |
| Screen | 15-minute call: availability, fitness, history with dogs | 45% |
| Identity | Aadhaar-based eKYC, address proof, bank account | 90% |
| Police verification | Third-party verification through local police records | 92% |
| References | Two references, one of them a previous employer | 85% |
| Academy | 5-day course (below) with a practical exam | 75% |
| Shadow walks | 6 supervised walks with a senior walker | 90% |
| **Certified** | Badge issued, kit handed over, first slots opened | **≈ 21% of all applicants** |

### 4.2 The 5-day WALKR Academy

1. **Canine body language and temperament.** Stress signals, reactive dogs, and safe ways to approach and greet.
2. **Leash handling and control.** The two-hand hold, passing other dogs, traffic, stray dogs and loud noises. Practical training with academy dogs.
3. **Health and heat.** Signs of heatstroke, pace limits by breed and temperature, hydration rules, paw care on hot tarmac.
4. **First aid and emergencies.** Bleeding, choking, bites, escape protocol, and how to trigger an SOS. Practised as role-play.
5. **Service and app.** Using the SOP in the app, talking to owners, key and gate protocol, and the walker code of conduct. Practical exam at the end of the day.

Training is free for walkers, matching Urban Company's subsidised model. Retraining is mandatory if a walker's rolling rating drops below 4.6 or after any safety incident.

### 4.3 The kit (issued at certification)

- Two breathable uniform tees and a rain shell with reflective strips.
- A double-handle traffic leash, a spare slip lead and a carabiner key clip.
- A biodegradable poop-bag dispenser, a collapsible bowl and a 750 ml bottle.
- A dog first-aid pouch: gauze, a saline wipe, tick remover and a cold pack.
- A phone chest mount for hands-free GPS and photos.

The kit costs WALKR about ₹2,400. It is recovered at ₹100 a week from walker earnings over 24 weeks, and the deduction is waived for walkers who reach 300 walks.

### 4.4 The per-walk SOP

Every step leaves a timestamped record in the app. A walk cannot be closed until all of them are done.

| # | Step | Proof captured |
|---|---|---|
| 1 | Arrive, start GPS | Geofence check at the home |
| 2 | Pickup photo | Photo of dog and walker at the door |
| 3 | Leash and harness check | Checkbox with a photo of the clip |
| 4 | Walk the planned loop | Live GPS trace streamed to the owner |
| 5 | Water break | Timestamped log; mandatory for walks over 30 min, or over 32 °C |
| 6 | Bathroom log | Pee and poop events, with a note if anything looks unusual |
| 7 | Photo moment | At least one photo during the walk |
| 8 | Drop-off | Photo inside the home, paws wiped, water bowl refilled |
| 9 | Report card | Auto-generated: route, distance, pace, breaks and photos |

### 4.5 Quality scoring

- **Walker score:** 50% customer rating, 25% SOP completion, 15% punctuality and 10% continuity.
- A score below 4.6 means mandatory retraining.
- A score below 4.3 for 30 days, or any proven safety breach, removes the walker from the platform.
- The top 10% of walkers by score get first pick of subscription slots and a lower commission (see §5.4).

---

## 5. Unit economics and monetisation

### 5.1 Revenue streams

1. **Commission on walks:** about 28% of the service value, deducted from the walker's payout.
2. **Convenience fee on on-demand bookings:** ₹19 a walk, waived on subscriptions.
3. **Subscription float and breakage:** plans are paid upfront each month, and missed walks roll over (see §6).
4. **Add-ons and consumables** (see §7).
5. **B2B (later):** gated-society partnerships and corporate pet benefits.

### 5.2 One 45-minute on-demand walk (modelled)

| Line | ₹ | Note |
|---|---|---|
| Walk price | 329 | |
| Convenience fee | 19 | |
| **Customer pays** | **348** | pre-GST |
| Walker payout (72% of walk price) | −237 | |
| **WALKR net revenue** | **111** | 32% of what the customer pays |
| Payment gateway (2%) | −7 | |
| Walk insurance | −6 | third-party liability and dog injury cover |
| Support and SOS desk | −8 | |
| Promotions and referrals (spread across walks) | −15 | |
| Kit and training (spread across walks) | −5 | |
| **Contribution** | **70** | ~20% of what the customer pays |

### 5.3 A daily-plan subscriber (1 × 30 min, modelled)

| Line | ₹ / month | Note |
|---|---|---|
| Plan price | 5,999 | 30 walks at an effective ₹200 each, 20% under on-demand |
| Walker payout (₹150 a walk, guaranteed slot) | −4,500 | lower per walk, but batched and predictable |
| **Net revenue** | **1,499** | 25% take |
| Gateway, insurance and support | −539 | about ₹18 a walk |
| **Contribution** | **960** | |
| Add-on contribution (see §7) | +180 | |
| **Contribution with add-ons** | **≈ 1,140** | |

**Lifetime value against acquisition cost:**

- Acquisition cost: ₹1,200 per subscriber, from society activations, vet-clinic referrals and owner-refers-owner credits.
- Average lifetime: about 10 months.
- Lifetime contribution: about ₹11,400, roughly **9.5×** the acquisition cost.
- Payback: about **5 weeks**.

### 5.4 Walker earnings

| | Mature-cell walker | Typical informal local walker |
|---|---|---|
| Model | 2 shifts of 4 h, mostly subscription slots | Group walks for 6–10 dogs; cash monthly |
| Walks an hour | ~1.5 (batched in the home zone) | Several dogs at once |
| Gross earnings per peak hour | ~₹240 | Depends on the number of dogs |
| Monthly (26 days, ~70% utilisation) | **~₹34,000** | Unstable; no cover on sick days |
| Protection | Accident insurance, SOS backup, guaranteed slot pay | None |

**Commission tiers:**

- Standard: 28%.
- Top-10% walkers: 25%.
- Commission is waived for a walker's first 20 walks, to speed up activation.

### 5.5 Cell P&L at maturity (modelled)

| | Per day | Per month |
|---|---|---|
| Walks | ~530 | ~15,900 |
| Gross booking value | ~₹1.15 lakh | ~₹34.5 lakh |
| WALKR net revenue (~28%) | ~₹32,000 | ~₹9.6 lakh |
| Variable costs (gateway, insurance, support, promotions) | | −₹3.5 lakh |
| Cell overheads (city ops lead, trainer share, local marketing) | | −₹3.2 lakh |
| **Cell contribution after overheads** | | **≈ ₹2.6–3.0 lakh** |

---

## 6. Retention and subscription mechanics

The target is **80%+ of subscribers still subscribed in month 2**. Urban Company reaches 80%+ repeat business on categories that recur only monthly **(UC)**. WALKR earns its repeat business through these mechanics:

- **The same walker every day.** The scheduler protects continuity: the dog knows the walker, and the owner knows them by name. Changes of walker are announced in advance, with a profile introduction.
- **Rollover credits.** Walks skipped with 12 hours' notice become credits that last 30 days. Owners don't feel they are paying for walks they don't use.
- **Pause, don't cancel.** Travel mode pauses the plan for 3–21 days in one tap. Cancelling takes two steps and shows the walker's name and photo.
- **Report-card habit.** A report card after every walk (route, photos, bathroom log) gives owners a daily reason to open the app.
- **Health trends.** Monthly charts of distance, pace and bathroom regularity give owners something to show their vet.
- **Annual plan.** Two months free when paid yearly, offered after the third month on a plan.

**Retention KPIs:**

| Metric | Target |
|---|---|
| On-demand → plan conversion within 30 days | ≥ 25% |
| Month-2 plan retention | ≥ 80% |
| Month-6 plan retention | ≥ 60% |
| Report-card open rate | ≥ 70% |
| Net Promoter Score | ≥ 60 |

---

## 7. Add-ons and consumables

All add-ons are sold in-app at the moment they are relevant: during or after a walk, or at plan renewal.

| Add-on | Price | Margin | Assumed attach rate | Contribution per subscriber per month |
|---|---|---|---|---|
| Paw wash and wipe-down | ₹99 per walk | 70% | 20% of subscribers, 4× a month | ₹55 |
| At-home grooming, with a partner groomer | ₹1,299 | 20% | 8% a month | ₹21 |
| Treat and chew subscription | ₹699 a month | 35% | 15% | ₹37 |
| WALKR smart GPS collar | ₹3,499 + ₹149 a month | 25% hardware, 70% service | 10% | ₹42 + hardware |
| Vet tele-consult | ₹399 | 30% | 5% a month | ₹6 |
| Poop bags and walk kit | ₹299 a quarter | 40% | 15% | ₹6 |
| **Blended** | | | | **≈ ₹180** |

The smart collar matters for more than its margin. It gives a GPS trace for the walks WALKR doesn't do, and lost-dog alerts. That keeps WALKR on the dog every hour of the day, not just during the walk.

---

## 8. Competitive positioning

| | Informal local walker | PetBacker | Rover | Wag! | **WALKR** |
|---|---|---|---|---|---|
| Model | Word of mouth, cash | Listing marketplace | Listing marketplace (US/EU) | On-demand marketplace (US) | **Managed, full-stack service** |
| Vetting | None | Profile and reviews; varies | Profile review plus a background check | Screening plus a background check | **eKYC, police verification, references, academy exam, shadow walks** |
| Training | None | None standardised | Optional resources | Online test | **5-day academy with retraining** |
| Standard procedure | None | None | Owner and sitter agree | App check-in | **9-step SOP enforced in the app** |
| Live GPS | No | Varies by provider | Yes | Yes | **Yes, with HUD, events and report card** |
| Price | Lowest, negotiated | Set by each provider | Set by each sitter | Set by the platform | **Fixed menu and plans** |
| Who is accountable | The walker | Mostly the provider | Platform guarantee programme | Platform | **WALKR: replacement walker, SOS desk, insurance** |
| India presence | Everywhere | Yes | No | No | **Bengaluru-first, cell by cell** |

**How WALKR differs from each:**

- **Informal walkers.** Same doorstep and similar price, with proof of every walk, a backup walker and insurance.
- **Listing marketplaces such as PetBacker.** You book a service, not a stranger. WALKR picks, trains and replaces the walker.
- **Rover and Wag!.** These show that live tracking and report cards are table stakes. They also show how hard a thin, open-supply marketplace is to run: Wag! went through a pre-packaged Chapter 11 restructuring in July 2025, and control passed to its secured lender. WALKR's answer is density and subscriptions before scale.
- **Indian pet-care brands** (pet retail, vet chains, grooming services) are partners, not rivals. They are acquisition channels (vet referrals) and add-on suppliers (grooming, treats).

---

## 9. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| A dog is injured or lost on a walk | Low | Severe | Double-handle leash, escape protocol, a GPS collar on reactive dogs, per-walk insurance, a 24×7 SOS desk with a vet on call |
| Customer and walker go off-platform | Medium | High | Subscription pricing below on-demand, insurance and backup that only apply on-platform, walker slot guarantees, a lower commission for loyal walkers |
| Walker churn | Medium | High | Guaranteed slot pay, home-zone batching for higher hourly earnings, kit deduction waiver, a career path (senior walker, trainer, cell lead) |
| Monsoon and heat disruption | High (seasonal) | Medium | Rain-shell kit, heat-index pace rules, indoor-play add-on, credit rollover on cancelled walks |
| Stray-dog encounters | High | Medium | Academy module, route selection that avoids known hotspots, ultrasonic deterrent in the kit, incident logging |
| Gated-society access friction | Medium | Medium | Society partnerships, walker ID cards with QR codes for security desks, a resident-welfare-association (RWA) demo day |
| Regulatory treatment of gig workers | Medium | Medium | Partner welfare in the model from day one: insurance, transparent commission, grievance redressal |

---

## 10. 90-day launch plan

### Days 0–30: Build supply (Indiranagar)

- Recruit 120 applicants and certify about 25 walkers, across 3 academy cohorts.
- Partner with 3 vet clinics and 2 pet stores for referrals and for academy dogs.
- Sign 5 gated-society demo days.
- Soft launch to a waitlist: free first walk with a ₹199 deposit credited to a plan.

### Days 31–60: Prove density

- Go live for on-demand and plans in the Indiranagar cell.
- Targets: 120 active dogs, 1.2 walks per walker-hour, on-time pickup above 93%.
- Run weekly SOP audits: sample 10% of walks and review photo and GPS proof.

### Days 61–90: Prove retention, open cell 2

- Targets: month-2 plan retention of 75% or more, and a 20% or higher conversion from on-demand to plans.
- Launch the smart collar pre-order and the paw-wash add-on.
- Open HSR Layout only if Indiranagar hits its fill-rate and on-time targets for four weeks in a row.

**Go/no-go metrics for cell 2:** fill rate ≥ 90%, on-time ≥ 95%, average rating ≥ 4.8, positive contribution per walk after promotions.

---

## 11. Sources

Urban Company and market facts cited above:

- 82% of FY25 NTV from repeat customers; 6.8 M annual transacting users — [YourStory, June 2025](https://yourstory.com/2025/06/urban-company-first-full-year-profit-revenue-jumps-38-ipo), [Business Standard](https://www.business-standard.com/companies/start-ups/urban-company-fy25-profit-revenue-growth-ipo-plans-125061801031_1.html)
- Repeat share ~76.4% (FY23) → ~82% (FY25) → ~86% (Q1 FY26) — [ICICI Direct IPO review](https://www.icicidirect.com/mailcontent/idirect_urbancompany_iporeview.pdf)
- Commission reported at ~25–30%; beauty's top slab cut from 30% to 25% — [Inc42](https://inc42.com/features/inside-urban-companys-marketplace-model-what-it-keeps-from-every-booking/), [Urban Company blog](https://www.urbancompany.com/blog/urban-company-announces-12-point-program-to-improve-partner-earnings-and-livelihood)
- Training ~90% subsidised; ₹250 crore invested in training since 2014; 200+ training centres — [Urban Company investor relations](https://investorrelations.urbancompany.com/announcements-and-highlights/service-partner-enablement), [Urban Company impact](https://www.urbancompany.com/impact)
- Wag! pre-packaged Chapter 11, July 2025 — [GlobeNewswire](https://www.globenewswire.com/news-release/2025/07/21/3118550/0/en/Wag-Group-Co-Announces-Recapitalization-Transaction-with-Retriever-LLC.html), [Bloomberg](https://www.bloomberg.com/news/articles/2025-07-22/dog-walking-app-wag-gets-nod-to-try-for-speedy-bankruptcy-exit)

Every WALKR figure (prices, conversion rates, densities, costs, earnings and KPI targets) is a planning assumption to be replaced with pilot data from the Indiranagar cell.
