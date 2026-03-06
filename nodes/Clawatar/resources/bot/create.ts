import type { INodeProperties } from 'n8n-workflow';

const showOnlyForBotCreate = {
	operation: ['create'],
	resource: ['bot'],
};

export const botCreateDescription: INodeProperties[] = [
	{
		displayName: 'Meeting URL',
		name: 'meetingUrl',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'https://meet.google.com/abc-defg-hij',
		displayOptions: {
			show: showOnlyForBotCreate,
		},
		description: 'Google Meet or Zoom meeting URL for the avatar to join',
		routing: {
			send: {
				type: 'body',
				property: 'meeting_url',
			},
		},
	},
	{
		displayName: 'Bot Name',
		name: 'botName',
		type: 'string',
		default: 'Ember',
		displayOptions: {
			show: showOnlyForBotCreate,
		},
		description: 'Display name for the avatar in the meeting',
		routing: {
			send: {
				type: 'body',
				property: 'bot_name',
			},
		},
	},
	{
		displayName: 'Context',
		name: 'context',
		type: 'string',
		typeOptions: {
			rows: 5,
		},
		default: '',
		displayOptions: {
			show: showOnlyForBotCreate,
		},
		description: 'Briefing context for the avatar (e.g. meeting agenda, CRM data, participant info)',
		routing: {
			send: {
				type: 'body',
				property: 'context',
			},
		},
	},
];
