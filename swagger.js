import swaggerUi from 'swagger-ui-express';
import { Router } from 'express';

const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'SubTracker API',
    version: '1.0.0',
    description: 'API documentation for SubTracker application',
  },
  servers: [
    { url: 'http://localhost:3000/api/v1' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          name: { type: 'string' },
          email: { type: 'string' },
        },
      },
      Subscription: {
        type: 'object',
        properties: {
          _id: { type: 'string' },
          name: { type: 'string' },
          price: { type: 'number' },
          currency: { type: 'string' },
          frequency: { type: 'string' },
          category: { type: 'string' },
          paymentMethod: { type: 'string' },
          status: { type: 'string' },
          startDate: { type: 'string', format: 'date-time' },
          renewalDate: { type: 'string', format: 'date-time' },
          user: { type: 'string' },
        },
      },
      AuthRequest: {
        type: 'object',
        properties: {
          email: { type: 'string' },
          password: { type: 'string' },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          token: { type: 'string' },
          user: { $ref: '#/components/schemas/User' },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/auth/sign-in': {
      post: {
        tags: ['Auth'],
        summary: 'Sign in',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AuthRequest' },
            },
          },
        },
        responses: {
          200: {
            description: 'Successful sign in',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' },
              },
            },
          },
        },
      },
    },
    '/auth/sign-up': {
      post: {
        tags: ['Auth'],
        summary: 'Sign up',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AuthRequest' },
            },
          },
        },
        responses: {
          201: {
            description: 'User created',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' },
              },
            },
          },
        },
      },
    },
    '/auth/sign-out': {
      post: {
        tags: ['Auth'],
        summary: 'Sign out',
        responses: {
          200: {
            description: 'Signed out',
          },
        },
      },
    },
    '/subscriptions': {
      get: {
        tags: ['Subscriptions'],
        summary: 'Get all subscriptions',
        responses: {
          200: {
            description: 'List of subscriptions',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Subscription' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Subscriptions'],
        summary: 'Create a subscription',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Subscription' },
            },
          },
        },
        responses: {
          201: {
            description: 'Subscription created',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Subscription' },
              },
            },
          },
        },
      },
    },
    '/subscriptions/{id}': {
      get: {
        tags: ['Subscriptions'],
        summary: 'Get subscription by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: {
            description: 'Subscription details',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Subscription' },
              },
            },
          },
        },
      },
      put: {
        tags: ['Subscriptions'],
        summary: 'Update subscription',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Subscription' },
            },
          },
        },
        responses: {
          200: {
            description: 'Subscription updated',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Subscription' },
              },
            },
          },
        },
      },
      delete: {
        tags: ['Subscriptions'],
        summary: 'Delete subscription',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: {
            description: 'Subscription deleted',
          },
        },
      },
    },
    '/subscriptions/{id}/cancel': {
      put: {
        tags: ['Subscriptions'],
        summary: 'Cancel subscription',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: {
            description: 'Subscription cancelled',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Subscription' },
              },
            },
          },
        },
      },
    },
    '/subscriptions/upcoming-renewals': {
      get: {
        tags: ['Subscriptions'],
        summary: 'Get upcoming renewals',
        responses: {
          200: {
            description: 'Upcoming renewals',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Subscription' },
                },
              },
            },
          },
        },
      },
    },
    '/subscriptions/users/{id}': {
      get: {
        tags: ['Subscriptions'],
        summary: 'Get user subscriptions',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
        ],
        responses: {
          200: {
            description: 'User subscriptions',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Subscription' },
                },
              },
            },
          },
        },
      },
    },
    // Add user endpoints as needed
  },
};

const router = Router();
router.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default router;
