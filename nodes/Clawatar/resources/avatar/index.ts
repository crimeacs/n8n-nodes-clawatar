import type { INodeProperties } from 'n8n-workflow';

const showOnlyForAvatar = {
	resource: ['avatar'],
};

export const avatarDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForAvatar,
		},
		options: [
			{
				name: 'Send Chat',
				value: 'chat',
				action: 'Send a chat message to the avatar',
				description: 'Make the avatar say something in the meeting',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/bots/{{$parameter.botId}}/chat',
					},
				},
			},
			{
				name: 'Set Expression',
				value: 'expression',
				action: 'Set avatar facial expression',
				description: 'Trigger a facial expression on the avatar',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/bots/{{$parameter.botId}}/expression',
					},
				},
			},
			{
				name: 'Set Gesture',
				value: 'gesture',
				action: 'Trigger avatar gesture',
				description: 'Make the avatar perform a gesture',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/bots/{{$parameter.botId}}/gesture',
					},
				},
			},
			{
				name: 'Change Color',
				value: 'recolor',
				action: 'Change avatar appearance',
				description: 'Change hair or material color on the avatar',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/bots/{{$parameter.botId}}/recolor',
					},
				},
			},
			{
				name: 'Reset Appearance',
				value: 'reset',
				action: 'Reset avatar appearance',
				description: 'Reset the avatar to default appearance',
				routing: {
					request: {
						method: 'POST',
						url: '=/api/bots/{{$parameter.botId}}/reset',
					},
				},
			},
		],
		default: 'chat',
	},
	{
		displayName: 'Bot ID',
		name: 'botId',
		type: 'string',
		default: '',
		required: true,
		displayOptions: {
			show: showOnlyForAvatar,
		},
		description: 'The ID of the bot in the meeting',
	},
	{
		displayName: 'Message',
		name: 'message',
		type: 'string',
		typeOptions: {
			rows: 3,
		},
		default: '',
		required: true,
		displayOptions: {
			show: {
				operation: ['chat'],
				resource: ['avatar'],
			},
		},
		description: 'The message for the avatar to speak',
		routing: {
			send: {
				type: 'body',
				property: 'message',
			},
		},
	},
	{
		displayName: 'Expression',
		name: 'expression',
		type: 'options',
		options: [
			{ name: 'Happy', value: 'happy' },
			{ name: 'Sad', value: 'sad' },
			{ name: 'Angry', value: 'angry' },
			{ name: 'Surprised', value: 'surprised' },
			{ name: 'Relaxed', value: 'relaxed' },
			{ name: 'Neutral', value: 'neutral' },
		],
		default: 'happy',
		displayOptions: {
			show: {
				operation: ['expression'],
				resource: ['avatar'],
			},
		},
		description: 'The facial expression to display',
		routing: {
			send: {
				type: 'body',
				property: 'expression',
			},
		},
	},
	{
		displayName: 'Intensity',
		name: 'intensity',
		type: 'number',
		typeOptions: {
			minValue: 0,
			maxValue: 1,
			numberStepSize: 0.1,
		},
		default: 0.8,
		displayOptions: {
			show: {
				operation: ['expression'],
				resource: ['avatar'],
			},
		},
		description: 'Expression intensity (0.0 to 1.0)',
		routing: {
			send: {
				type: 'body',
				property: 'intensity',
			},
		},
	},
	{
		displayName: 'Gesture',
		name: 'gesture',
		type: 'options',
		options: [
			{ name: 'Wave', value: 'wave' },
			{ name: 'Nod', value: 'nod' },
			{ name: 'Shake Head', value: 'shake' },
			{ name: 'Thumbs Up', value: 'thumbsup' },
		],
		default: 'wave',
		displayOptions: {
			show: {
				operation: ['gesture'],
				resource: ['avatar'],
			},
		},
		description: 'The gesture to perform',
		routing: {
			send: {
				type: 'body',
				property: 'gesture',
			},
		},
	},
	{
		displayName: 'Material',
		name: 'material',
		type: 'options',
		options: [
			{ name: 'Hair', value: 'hair' },
			{ name: 'Eyes', value: 'eye' },
			{ name: 'Face', value: 'face' },
			{ name: 'Body', value: 'body' },
		],
		default: 'hair',
		displayOptions: {
			show: {
				operation: ['recolor'],
				resource: ['avatar'],
			},
		},
		description: 'Which part of the avatar to recolor',
		routing: {
			send: {
				type: 'body',
				property: 'filter',
			},
		},
	},
	{
		displayName: 'Color',
		name: 'color',
		type: 'string',
		default: '0xFFD700',
		placeholder: '0xFFD700',
		displayOptions: {
			show: {
				operation: ['recolor'],
				resource: ['avatar'],
			},
		},
		description: 'Hex color value (e.g. 0xFFD700 for gold, 0xFF69B4 for pink)',
		routing: {
			send: {
				type: 'body',
				property: 'color',
			},
		},
	},
];
