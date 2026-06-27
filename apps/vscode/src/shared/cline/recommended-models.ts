interface ClineRecommendedModel {
	id: string
	name: string
	description: string
	tags: string[]
}

export interface ClineRecommendedModelsData {
	recommended: ClineRecommendedModel[]
	free: ClineRecommendedModel[]
}

/**
 * Hardcoded fallback shown when upstream recommended models are not enabled or unavailable.
 */
export interface ProviderSuggestedModelsData {
	popular: ClineRecommendedModel[]
	free: ClineRecommendedModel[]
}

export const OPENROUTER_SUGGESTED_MODELS: ProviderSuggestedModelsData = {
	popular: [
		{
			id: "google/gemini-2.5-pro",
			name: "Google Gemini 2.5 Pro",
			description: "Google's most capable model with 1M context",
			tags: ["POPULAR"],
		},
		{
			id: "anthropic/claude-sonnet-4.5",
			name: "Anthropic Claude Sonnet 4.5",
			description: "Strong coding and agent performance",
			tags: ["POPULAR"],
		},
		{
			id: "openai/gpt-4.1",
			name: "OpenAI GPT-4.1",
			description: "Frontier model with strong instruction following",
			tags: ["POPULAR"],
		},
		{
			id: "deepseek/deepseek-r1",
			name: "DeepSeek R1",
			description: "Frontier reasoning model, competitive with o1",
			tags: ["POPULAR"],
		},
		{
			id: "meta-llama/llama-4-maverick",
			name: "Meta Llama 4 Maverick",
			description: "Meta's latest open model for coding tasks",
			tags: ["POPULAR"],
		},
	],
	free: [
		{
			id: "meta-llama/llama-3.3-70b-instruct:free",
			name: "Meta Llama 3.3 70B",
			description: "Powerful open-source model, great for coding",
			tags: ["FREE"],
		},
		{
			id: "deepseek/deepseek-chat-v3-0324:free",
			name: "DeepSeek Chat V3",
			description: "Fast and capable, excellent for code generation",
			tags: ["FREE"],
		},
		{
			id: "google/gemini-2.0-flash-exp:free",
			name: "Google Gemini 2.0 Flash Exp",
			description: "Google's fast experimental model",
			tags: ["FREE"],
		},
		{
			id: "qwen/qwen3-235b-a22b:free",
			name: "Qwen 3 235B",
			description: "Alibaba's large MoE model with strong coding",
			tags: ["FREE"],
		},
		{
			id: "mistralai/mistral-7b-instruct:free",
			name: "Mistral 7B Instruct",
			description: "Lightweight and fast, good for simple tasks",
			tags: ["FREE"],
		},
	],
}

export const REQUESTY_SUGGESTED_MODELS: ProviderSuggestedModelsData = {
	popular: [
		{
			id: "anthropic/claude-sonnet-4.5",
			name: "Anthropic Claude Sonnet 4.5",
			description: "Strong coding and agent performance",
			tags: ["POPULAR"],
		},
		{
			id: "google/gemini-2.5-pro",
			name: "Google Gemini 2.5 Pro",
			description: "Google's most capable model",
			tags: ["POPULAR"],
		},
		{
			id: "openai/gpt-4.1",
			name: "OpenAI GPT-4.1",
			description: "Frontier instruction-following model",
			tags: ["POPULAR"],
		},
	],
	free: [
		{
			id: "meta-llama/llama-3.3-70b-instruct",
			name: "Meta Llama 3.3 70B",
			description: "Open-source powerhouse",
			tags: ["FREE"],
		},
		{
			id: "deepseek/deepseek-r1",
			name: "DeepSeek R1",
			description: "Open-weights reasoning model",
			tags: ["FREE"],
		},
	],
}

export const GROQ_SUGGESTED_MODELS: ProviderSuggestedModelsData = {
	popular: [
		{
			id: "llama-3.3-70b-versatile",
			name: "Llama 3.3 70B Versatile",
			description: "Fast and capable on Groq hardware",
			tags: ["POPULAR"],
		},
		{
			id: "llama3-groq-70b-8192-tool-use-preview",
			name: "Llama 3 Groq 70B Tool Use",
			description: "Optimized for tool use and function calling",
			tags: ["POPULAR"],
		},
		{
			id: "mixtral-8x7b-32768",
			name: "Mixtral 8x7B",
			description: "MoE model with 32K context",
			tags: ["POPULAR"],
		},
	],
	free: [
		{
			id: "gemma2-9b-it",
			name: "Gemma 2 9B IT",
			description: "Google's small but capable instruction model",
			tags: ["FREE"],
		},
		{
			id: "llama-3.1-8b-instant",
			name: "Llama 3.1 8B Instant",
			description: "Ultra-fast inference on Groq",
			tags: ["FREE"],
		},
	],
}

export const HUGGINGFACE_SUGGESTED_MODELS: ProviderSuggestedModelsData = {
	popular: [
		{
			id: "Qwen/Qwen2.5-Coder-32B-Instruct",
			name: "Qwen 2.5 Coder 32B",
			description: "Best open coding model",
			tags: ["POPULAR"],
		},
		{
			id: "deepseek-ai/DeepSeek-Coder-V2-Instruct",
			name: "DeepSeek Coder V2",
			description: "Strong coding performance",
			tags: ["POPULAR"],
		},
		{
			id: "mistralai/Codestral-22B-v0.1",
			name: "Mistral Codestral 22B",
			description: "Mistral's coding specialist",
			tags: ["POPULAR"],
		},
	],
	free: [
		{
			id: "Qwen/Qwen2.5-72B-Instruct",
			name: "Qwen 2.5 72B",
			description: "Large capable open model",
			tags: ["FREE"],
		},
		{
			id: "mistralai/Mistral-7B-Instruct-v0.3",
			name: "Mistral 7B",
			description: "Lightweight, fast inference",
			tags: ["FREE"],
		},
	],
}

export const CLINE_RECOMMENDED_MODELS_FALLBACK: ClineRecommendedModelsData = {
	recommended: [
		{
			id: "google/gemini-3.1-pro-preview",
			name: "Google Gemini 3.1 Pro Preview",
			description: "Latest Gemini release with 1m ctx window and strong coding performance",
			tags: ["NEW"],
		},
		{
			id: "anthropic/claude-sonnet-4.6",
			name: "Anthropic Claude Sonnet 4.6",
			description: "Latest Sonnet release with strong coding and agent performance",
			tags: ["NEW"],
		},
		{
			id: "anthropic/claude-opus-4.6",
			name: "Anthropic Claude Opus 4.6",
			description: "Most intelligent model for agents and coding",
			tags: ["BEST"],
		},
		{
			id: "openai/gpt-5.3-codex",
			name: "OpenAI GPT-5.3 Codex",
			description: "OpenAI's latest with strong coding abilities",
			tags: ["NEW"],
		},
	],
	free: [
		{
			id: "kwaipilot/kat-coder-pro",
			name: "KwaiKAT Kat Coder Pro",
			description: "KwaiKAT's most advanced agentic coding model in the KAT-Coder series",
			tags: ["FREE"],
		},
		{
			id: "arcee-ai/trinity-large-preview:free",
			name: "Arcee AI Trinity Large Preview",
			description: "Arcee AI's advanced large preview model in the Trinity series",
			tags: ["FREE"],
		},
	],
}
