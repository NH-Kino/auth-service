import { Logger } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { type MicroserviceOptions } from '@nestjs/microservices'

import { AppModule } from './app.module'
import { getMicroServiceConfig, setupSwagger } from './core/config'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	const logger = new Logger()

	setupSwagger(app)

	app.connectMicroservice<MicroserviceOptions>(getMicroServiceConfig())

	await app.startAllMicroservices()
	await app.init()

	logger.log(`Модуль авторизации запущен`)
	logger.log(`Документация Swagger: /docs`)
}
bootstrap()
