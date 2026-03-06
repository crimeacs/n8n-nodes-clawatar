import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { botDescription } from './resources/bot';
import { sessionDescription } from './resources/session';
import { avatarDescription } from './resources/avatar';

export class Clawatar implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Clawatar',
		name: 'clawatar',
		icon: 'file:../../icons/clawatar.svg',
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'AI avatar that joins meetings and works autonomously',
		defaults: {
			name: 'Clawatar',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'clawatarApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{$credentials?.baseUrl}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Bot',
						value: 'bot',
						description: 'Create, manage, and remove avatar bots from meetings',
					},
					{
						name: 'Session',
						value: 'session',
						description: 'View meeting sessions and transcripts',
					},
					{
						name: 'Avatar',
						value: 'avatar',
						description: 'Control the avatar during a meeting (chat, expressions, appearance)',
					},
				],
				default: 'bot',
			},
			...botDescription,
			...sessionDescription,
			...avatarDescription,
		],
	};
}
