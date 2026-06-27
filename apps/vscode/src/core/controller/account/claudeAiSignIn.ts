import { Empty, EmptyRequest } from "@shared/proto/cline/common"
import { ShowMessageType } from "@shared/proto/host/window"
import { HostProvider } from "@/hosts/host-provider"
import { AuthService } from "@/sdk/auth-service"
import { Logger } from "@/shared/services/Logger"
import { Controller } from ".."

export async function claudeAiSignIn(controller: Controller, _: EmptyRequest): Promise<Empty> {
	try {
		const authService = AuthService.getInstance()

		authService
			.claudeAiLogin()
			.then(async () => {
				HostProvider.window.showMessage({
					type: ShowMessageType.INFORMATION,
					message: "Successfully signed in to Claude.ai",
				})
				await controller.postStateToWebview()
			})
			.catch((error) => {
				Logger.error("[claudeAiSignIn] OAuth flow failed:", error)
				const errorMessage = error instanceof Error ? error.message : String(error)
				if (!errorMessage.includes("timed out")) {
					HostProvider.window.showMessage({
						type: ShowMessageType.ERROR,
						message: `Claude.ai sign in failed: ${errorMessage}`,
					})
				}
			})
	} catch (error) {
		Logger.error("[claudeAiSignIn] Failed to start OAuth flow:", error)
		throw error
	}

	return {}
}
