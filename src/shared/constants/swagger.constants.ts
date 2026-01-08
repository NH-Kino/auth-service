export interface SwaggerConfig {
	title: string
	description: string
	version: string
	path: string
}

export const defaultSwaggerConfig: SwaggerConfig = {
	title: 'NH-Kino API - AuthService',
	description: 'Это микросервис для работы с авторизацией в NH-Kino',
	version: '1.0.0',
	path: '/docs'
}
