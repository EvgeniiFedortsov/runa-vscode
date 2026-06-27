import { Empty, EmptyRequest } from "@shared/proto/cline/common"
import { AuthService } from "@/sdk/auth-service"
import { Logger } from "@/shared/services/Logger"
import { Controller } from ".."

export async function claudeAiSignOut(controller: Controller, _: EmptyRequest): Promise<Empty> {
	try {
		const authService = AuthService.getInstance()
		await authService.claudeAiLogout()
		await controller.postStateToWebview()
	} catch (error) {
		Logger.error("[claudeAiSignOut] Failed to sign out:", error)
		throw error
	}
	return {}
}
