# Entry Verification Policy

This project aims to be useful and trustworthy, not merely large. A working link does not prove that a tool is free, safe, open source, or suitable for a particular use.

## What maintainers should check

Before marking an entry as reviewed, check the provider's own sources:

1. **Identity and official URL:** confirm that the link belongs to the actual product or its official source repository.
2. **What it does:** confirm the description against the product's current documentation or official feature page.
3. **Access and pricing:** inspect the official pricing or plan page. Record whether access is free, freemium, trial-only, paid, or usage-based. Note material quotas, credits, regional restrictions, and payment-card requirements when clear.
4. **License:** for software or model weights described as open source, link to the official repository and inspect its license. Do not infer a license from a product label or marketing copy.
5. **Availability:** check whether sign-up or access is restricted by region, waitlist, platform, or account type when that materially affects readers.
6. **Privacy and terms:** do not imply that a tool is private, secure, or suitable for sensitive data unless official documentation supports that claim.

## Evidence and review dates

For every reviewed entry, keep a source trail in the pull request or issue:

- Official product / documentation URL
- Official pricing or plan URL, if applicable
- Official source repository and license URL, if applicable
- Date checked (YYYY-MM-DD)
- Reviewer’s short note about important limits or uncertainty

If a fact cannot be confirmed, use cautious wording such as **"Check current pricing"**, **"License not verified"**, or **"Availability varies"**. Do not guess.

## Review cadence

- Re-check pricing and access labels at least every 90 days.
- Re-check entries sooner when a provider announces a plan, product, or licensing change.
- Review reported broken links promptly.
- Remove or clearly mark discontinued products rather than silently leaving stale claims.

## What automated checks do not prove

The link checker verifies whether a URL responds to an automated request. Some providers block automated clients, and a passing response does not establish that the page is current or that the product works. Markdown lint checks formatting only. Human review of official sources remains necessary.

## Current directory status

The initial 34 README entries have dated source checks recorded below. Six coding-agent additions were checked against their official repositories and license metadata on 2026-12-12; their evidence is recorded below. This first pass checks official product, pricing, access, or license evidence as applicable; it is not a certification of product quality, privacy, safety, regional availability, or commercial suitability. Read each row's notes and re-check provider sources at least every 90 days.

## Initial verification log

| Entry | Official evidence checked | Result | Date |
|---|---|---|---|
| Aider | [Official product site](https://aider.chat/); [official GitHub repository and license](https://github.com/Aider-AI/aider) | Terminal-based AI pair programmer; repository declares Apache-2.0. Model-provider/API charges may apply depending on the selected model. | 2026-12-12 |
| Mistral Vibe | [Official product page](https://mistral.ai/products/vibe/) | Provider states that Le Chat is now Vibe; a free plan is available with limited capabilities. | 2026-12-12 |
| GitHub Copilot | [Official plans and pricing](https://github.com/features/copilot/plans) | Free plan lists 2,000 code completions per month; chat and agent usage are limited. | 2026-12-13 |
| Ollama | [Official site](https://ollama.com/); [official repository and license](https://github.com/ollama/ollama) | Official repository declares MIT; the license of each downloadable model must be checked separately. | 2026-12-12 |
| Perplexity | [Official pricing page](https://www.perplexity.ai/enterprise/pricing) | A $0 Free plan is listed; feature and usage limits apply. | 2026-12-12 |
| Replit | [Official pricing](https://replit.com/pricing); [official plan documentation](https://docs.replit.com/features/platforms/chatgpt) | Replit Starter is identified as a free plan; product and Agent usage limits apply. | 2026-12-12 |
| ElevenLabs | [Official pricing page](https://elevenlabs.io/pricing) | Free plan lists 10,000 monthly credits; commercial license is listed with the paid Starter plan, not Free. | 2026-12-13 |
| ChatGPT | [Official Free Tier FAQ](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq) | Free access is available; tools such as uploads and image creation have separate usage limits. | 2026-12-12 |
| Microsoft Copilot | [Official Microsoft support page](https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365) | Microsoft describes a free version; features and availability vary by region and account. | 2026-12-12 |
| Adobe Firefly | [Official plans page](https://www.adobe.com/products/firefly/plans.html) | Firefly Free includes limited daily generations; paid plans have larger allowances. | 2026-12-12 |
| Canva | [Official pricing page](https://www.canva.com/pricing/) | Free plan is available; AI allowance is limited and usage differs by tool and plan. | 2026-12-13 |
| DeepSeek | [Official app page](https://www.deepseek.com/en/download/); [official announcement](https://api-docs.deepseek.com/news/news250115/) | Official sources describe the assistant app as free to use. Availability and current limits should be checked in-product. | 2026-12-12 |
| Ideogram | [Official plan documentation](https://docs.ideogram.ai/plans-and-billing/available-plans) | New accounts start with zero free credits; some pre-existing eligible accounts receive weekly credits. Do not present this as a generally available free plan. | 2026-12-12 |
| Leonardo AI | [Official pricing](https://leonardo.ai/pricing) | Free plan lists 150 daily fast tokens; free creations are public by default. | 2026-12-12 |
| Claude | [Official pricing](https://claude.com/pricing) | A $0 Free plan is listed; usage limits reset over time and weekly. | 2026-12-12 |
| Consensus | [Official subscription-plan help page](https://help.consensus.app/en/articles/10087865-subscription-plans) | Free tier is $0 with limited research-agent, search, extraction, and API/MCP usage. | 2026-12-12 |
| Elicit | [Official pricing](https://elicit.com/pricing) | Basic plan is free; research-agent and report usage is limited. | 2026-12-12 |
| DeepL Write | [Official free terms](https://www.deepl.com/en/terms-of-use?tab=free); [character limits](https://support.deepl.com/hc/en-us/articles/6318834492700-About-DeepL-Write) | Free website use is available up to 1,500 characters per request; free terms allow submitted content to be processed to improve services. | 2026-12-12 |
| Suno | [Official pricing](https://suno.com/pricing); [download policy](https://help.suno.com/en/articles/13876865) | Free plan lists 50 song credits per day, no monthly song downloads, and no commercial rights. A separate trial-download policy may apply to some free users; it does not grant commercial rights. | 2026-12-13 |
| LM Studio | [Official pricing and terms](https://lmstudio.ai/pricing) | Free plan includes local model running; local compute remains the user's responsibility. | 2026-12-12 |
| Whisper | [Official repository license](https://github.com/openai/whisper/blob/main/LICENSE) | Repository license is MIT. | 2026-12-12 |
| Stable Diffusion | [Official CompVis repository and model license](https://github.com/CompVis/stable-diffusion) | The model weights use CreativeML OpenRAIL-M with specific use-based restrictions. | 2026-12-12 |
| Google AI Studio | [Official Gemini API pricing](https://aistudio.google.com/docs/pricing) | Free tier applies to selected models; usage quotas and data-use terms differ from paid tiers. | 2026-12-12 |
| Hugging Face | [Official pricing](https://huggingface.co/pricing); [Inference Providers billing](https://huggingface.co/docs/inference-providers/main/pricing) | Hub access has free options, but Free accounts have no included monthly inference credits. | 2026-12-12 |
| OpenRouter | [Official pricing](https://openrouter.ai/pricing) | Free plan lists 25+ free models; paid model inference is billed at provider rates. | 2026-12-12 |
| Gemini Notebook | [Official plans](https://notebook.google/plans); [official rebrand announcement](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/) | Standard plan is available with usage limits and up to 50 sources per notebook; paid Google AI plans raise limits. | 2026-12-12 |
| Grammarly | [Official plans](https://www.grammarly.com/plans) | Free plan is $0 and includes 100 AI prompts per month; Pro adds advanced writing features. | 2026-12-12 |
| Microsoft Designer | [Official Microsoft product and plan page](https://www.microsoft.com/en-us/microsoft-365/microsoft-designer) | Microsoft lists a Free plan with monthly credits for AI design features. | 2026-12-12 |
| LanguageTool | [Official product page](https://languagetool.org/); [Premium page](https://languagetool.org/premium) | Free account and basic grammar checking are available; advanced suggestions are positioned as Premium. | 2026-12-12 |
| Semantic Scholar | [Official FAQ](https://webflow.semanticscholar.org/faq); [official access notes](https://webflow.semanticscholar.org/about/librarians) | AI-powered academic search is free; access to some full-text papers depends on publisher or institutional access. | 2026-12-12 |
| Google Gemini | [Official Gemini Apps limits](https://support.google.com/gemini/answer/16275805) | Personal accounts without a paid AI plan have standard usage limits; limits and feature availability can change. | 2026-12-12 |
| Cursor | [Official pricing](https://cursor.com/pricing) | Free plan includes limited Agent and Chat requests. Paid plan and model availability can change. | 2026-12-13 |
| QuillBot | [Official Premium page](https://quillbot.com/premium) | Free plan includes paraphrasing up to 125 words, two modes, basic grammar, and limited usage of other features. | 2026-12-12 |
| Replicate | [Official pricing](https://replicate.com/pricing) | Usage-based billing; model runs are billed by runtime or input/output depending on model. | 2026-12-12 |
| Cline | [Official source repository](https://github.com/cline/cline) | Repository declares Apache-2.0. Model/provider costs may apply. | 2026-12-12 |
| Codex CLI | [Official source repository](https://github.com/openai/codex) | Repository declares Apache-2.0. Model access requires an eligible plan or API billing. | 2026-12-12 |
| Gemini CLI | [Official source repository](https://github.com/google-gemini/gemini-cli) | Repository declares Apache-2.0. Gemini access and quotas depend on the selected sign-in or API route. | 2026-12-12 |
| Goose | [Official source repository](https://github.com/aaif-goose/goose) | Repository declares Apache-2.0. Model/provider costs may apply. | 2026-12-12 |
| OpenCode | [Official source repository](https://github.com/anomalyco/opencode) | Repository declares MIT. Model/provider costs may apply. | 2026-12-12 |
| OpenHands | [Official source repository](https://github.com/OpenHands/OpenHands) | Repository declares MIT. Model/provider and hosting costs may apply. | 2026-12-12 |
| Adobe Podcast | [Official plans and limits](https://podcast.adobe.com/plans) | Free Enhance Speech: files up to 30 minutes and 1 hour/day; Studio projects up to 30 minutes and 2 downloads/day. | 2026-12-13 |
| Descript | [Official pricing](https://www.descript.com/pricing) | Free plan lists 1 media hour/month and 100 one-time AI credits; AI tools are limited. | 2026-12-13 |
| Jan | [Official repository](https://github.com/janhq/jan); [license](https://github.com/janhq/jan/blob/main/LICENSE) | Repository states Apache-2.0; local inference requires suitable hardware and model licenses vary. | 2026-12-13 |
| llama.cpp | [Official repository](https://github.com/ggml-org/llama.cpp); [license](https://github.com/ggml-org/llama.cpp/blob/master/LICENSE) | Repository declares MIT; downloaded model licenses are separate. | 2026-12-13 |
| Playground AI | [Official pricing](https://playgroundai.com/design/pricing) | Free plan lists 5 Playground v3 images per rolling 3-hour window and 6 monthly credits shared across other models/tools. | 2026-12-13 |
| ResearchRabbit | [Official pricing](https://www.researchrabbit.ai/pricing); [free-tier guide](https://learn.researchrabbit.ai/en/articles/12865509-researchrabbit-free-tier) | Free Forever tier includes unlimited searches and collections and up to 50 seed articles. | 2026-12-13 |

The initial 34 entries have dated source checks recorded above. The six coding-agent additions have source and license checks, but their pricing and hosted model access have not all been independently verified. The claims below were rechecked against official provider pages on 2026-12-13; these are point-in-time snapshots, not permanent guarantees. Re-check official sources at least every 90 days.
