import type { INodeProperties } from 'n8n-workflow';
import { botCreateDescription } from './create';
import { botGetDescription } from './get';

const showOnlyForBot = {
	resource: ['bot'],
};

export const botDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForBot,
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a bot and join a meeting',
				description: 'Send the AI avatar to join a Google Meet or Zoom call',
				routing: {
					request: {
						method: 'POST',
						url: '/api/bots/',
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get bot status',
				description: 'Get the current status of a bot',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/bots/{{$parameter.botId}}',
					},
				},
			},
			{
				name: 'List',
				value: 'list',
				action: 'List all bots',
				description: 'Get all bots for your account',
				routing: {
					request: {
						method: 'GET',
						url: '/api/bots/',
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Stop and remove a bot',
				description: 'Remove the avatar from the meeting',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/api/bots/{{$parameter.botId}}',
					},
				},
			},
		],
		default: 'create',
	},
	...botCreateDescription,
	...botGetDescription,
];
