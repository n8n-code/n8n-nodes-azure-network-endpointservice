import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkEndpointserviceApi implements ICredentialType {
        name = 'N8nDevAzureNetworkEndpointserviceApi';

        displayName = 'Azure Network Endpointservice API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkEndpointservice/azure-network-endpointservice.png', dark: 'file:../nodes/AzureNetworkEndpointservice/azure-network-endpointservice.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Endpointservice API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
