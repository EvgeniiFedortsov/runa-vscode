import { EmptyRequest } from "@shared/proto/cline/common"
import type { Mode } from "@shared/storage/types"
import { VSCodeButton } from "@vscode/webview-ui-toolkit/react"
import { useExtensionState } from "@/context/ExtensionStateContext"
import { useProviderConfig } from "@/hooks/useProviderConfig"
import { useProviderModels } from "@/hooks/useProviderModels"
import { AccountServiceClient } from "@/services/grpc-client"
import { ModelInfoView } from "../common/ModelInfoView"
import { ModelSelector } from "../common/ModelSelector"

// Provider ID для "claude-code" провайдера, авторизованного через claude.ai
const CLAUDE_AI_PROVIDER_ID = "claude-code"

interface ClaudeAiProviderProps {
	showModelOptions: boolean
	isPopup?: boolean
	currentMode: Mode
}

export const ClaudeAiProvider = ({ showModelOptions, isPopup, currentMode }: ClaudeAiProviderProps) => {
	const { claudeAiIsAuthenticated } = useExtensionState()
	const { models, defaultModelId } = useProviderModels(CLAUDE_AI_PROVIDER_ID)
	const { config, commitSelection } = useProviderConfig(CLAUDE_AI_PROVIDER_ID)
	const committedSelection = currentMode === "plan" ? config?.planSelection : config?.actSelection
	const selectedModelId = committedSelection?.modelId ?? defaultModelId ?? ""
	const selectedModelInfo = models[selectedModelId]

	const handleSignIn = () => {
		AccountServiceClient.makeUnaryRequest(
			"claudeAiSignIn",
			EmptyRequest.create({}),
			EmptyRequest.toJSON,
			(v: unknown) => v,
		).catch(console.error)
	}

	const handleSignOut = () => {
		AccountServiceClient.makeUnaryRequest(
			"claudeAiSignOut",
			EmptyRequest.create({}),
			EmptyRequest.toJSON,
			(v: unknown) => v,
		).catch(console.error)
	}

	const handleModelChange = (modelId: string) => {
		if (!modelId) return
		const modelInfo = models[modelId] ?? selectedModelInfo
		if (!modelInfo) return
		void commitSelection(currentMode, {
			providerId: CLAUDE_AI_PROVIDER_ID,
			modelId,
			modelInfo,
		}).catch(console.error)
	}

	return (
		<div>
			<div style={{ marginBottom: 15 }}>
				{claudeAiIsAuthenticated ? (
					<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
						<span style={{ color: "var(--vscode-descriptionForeground)", fontSize: 12 }}>
							Signed in to Claude.ai
						</span>
						<VSCodeButton appearance="secondary" onClick={handleSignOut}>
							Sign Out
						</VSCodeButton>
					</div>
				) : (
					<div>
						<p style={{ fontSize: 12, color: "var(--vscode-descriptionForeground)", marginBottom: 10 }}>
							Sign in with your Claude.ai Pro, Max, or Team subscription to use Claude models without an API key.
						</p>
						<VSCodeButton onClick={handleSignIn}>Sign in to Claude.ai</VSCodeButton>
					</div>
				)}
			</div>

			{claudeAiIsAuthenticated && showModelOptions && (
				<>
					<ModelSelector
						label="Model"
						models={models}
						onChange={(event: Event) => handleModelChange((event.target as HTMLSelectElement | null)?.value ?? "")}
						selectedModelId={selectedModelId}
					/>
					{selectedModelInfo && (
						<ModelInfoView isPopup={isPopup} modelInfo={selectedModelInfo} selectedModelId={selectedModelId} />
					)}
				</>
			)}
		</div>
	)
}
