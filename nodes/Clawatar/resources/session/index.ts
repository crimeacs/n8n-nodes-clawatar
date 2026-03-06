import type { INodeProperties } from 'n8n-workflow';

const showOnlyForSession = {
	resource: ['session'],
};

export const sessionDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForSession,
		},
		options: [
			{
				name: 'List',
				value: 'list',
				action: 'List all sessions',
				description: 'Get all meeting sessions with status',
				routing: {
					request: {
						method: 'GET',
						url: '/api/tenants/me/sessions',
					},
				},
			},
			{
				name: 'Get Transcript',
				value: 'getTranscript',
				action: 'Get session transcript',
				description: 'Get the full transcript of a meeting session',
				routing: {
					request: {
						method: 'GET',
						url: '=/api/tenants/me/sessions/{{$parameter.sessionId}}/transcript',
					},
				},
			},
		],
		default: 'list',
	},
	{
		displayName: 'Session ID',
		name: 'sessionId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: {
				operation: ['getTranscript'],
				resource: ['session'],
			},
		},
		description: 'The ID of the session',
	},
];
