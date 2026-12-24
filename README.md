# ClubDesk

Fictional-data agentic website for the Open Agentic Web Challenge. Not a real booking site: no payment, no real reservation, no personal data.

Two agents: `clubdesk_assistant` (concierge: visitor chat, simulated hold, enquiry draft, venue partner) delegates matching and eligibility to `clubdesk_matcher` (schedule ranking, tradeoffs, local age-band eligibility). Partner venue network: https://clubdesk-spike-venue.netlify.app/venue (origin in manifest `allowed_peers`).

Rebuild: `node ../official/skills/agentify-website/scripts/build_network.mjs clubdesk.hocon --manifest agent-manifest.json`
