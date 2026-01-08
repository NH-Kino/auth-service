import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	SendOtpRequest,
	SendOtpResponse
} from '@nh-kino/contracts/gen/auth'
import { APP } from 'src/shared/constants'

import { AuthService } from './auth.service'

@Controller('auth')
export class AuthController {
	public constructor(private readonly authService: AuthService) {}

	@GrpcMethod(APP.nameMicroService, 'SendOtp')
	public async sendOtp(data: SendOtpRequest): Promise<SendOtpResponse> {
		console.log(`OTP ответ: ${data.identifier} ${data.type}`)

		return {
			ok: true
		}
	}
}
