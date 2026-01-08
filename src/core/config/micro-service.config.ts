import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { APP } from 'src/shared/constants'

export function getMicroServiceConfig(): MicroserviceOptions {
	return {
		transport: Transport.GRPC,
		options: {
			package: APP.packageMicroService,
			protoPath: APP.protoUrl,
			url: 'localhost:50051',
			loader: {
				keepCase: false,
				longs: String,
				enums: String,
				defaults: true,
				oneofs: true
			}
		}
	}
}
