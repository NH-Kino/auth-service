import { MicroserviceOptions, Transport } from '@nestjs/microservices'

export function getMicroServiceConfig(): MicroserviceOptions {
	return {
		transport: Transport.GRPC,
		options: {
			package: 'auth.v1',
			protoPath: 'node_modules/@nh-kino/contracts/proto/auth.proto',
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
