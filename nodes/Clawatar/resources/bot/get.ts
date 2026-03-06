import type { INodeProperties } from 'n8n-workflow';

const showForBotWithId = {
	operation: ['get', 'delete'],
	resource: ['bot'],
};

export const botGetDescription: INodeProperties[] = [
	{
		displayName: 'Bot ID',
		name: 'botId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: showForBotWithId,
		},
		description: 'The ID of the bot',
	},
];
