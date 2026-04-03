import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CU Lost & Found Platform API",
      version: "1.0.0",
      description:
        "AI-powered Lost and Found Management System for Chandigarh University. Report, search, and recover lost items with smart matching and real-time notifications.",
      contact: {
        name: "CU Tech Team",
        email: "support@cu-lf.org"
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT"
      }
    },
    servers: [
      {
        url: "http://localhost:4000",
        description: "Development server"
      },
      {
        url: "https://api.cu-lf.live",
        description: "Production server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "JWT Access Token for authenticated endpoints"
        }
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "string", description: "User ID (MongoDB ObjectId)" },
            email: { type: "string", format: "email" },
            name: { type: "string" },
            phone: { type: "string" },
            role: { type: "string", enum: ["student", "faculty", "admin"] },
            department: { type: "string" },
            trustScore: { type: "number", minimum: 0, maximum: 100 },
            trustLevel: { type: "string", enum: ["bronze", "silver", "gold"] },
            verificationStatus: {
              type: "string",
              enum: ["unverified", "phone_verified", "kyc_verified"]
            },
            avatarUrl: { type: "string", nullable: true },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        ItemReport: {
          type: "object",
          properties: {
            id: { type: "string" },
            itemName: { type: "string" },
            type: { type: "string", enum: ["lost", "found"] },
            category: { type: "string" },
            description: { type: "string" },
            date: { type: "string", format: "date" },
            location: {
              type: "object",
              properties: {
                latitude: { type: "number" },
                longitude: { type: "number" },
                address: { type: "string" }
              }
            },
            images: {
              type: "array",
              items: { type: "string" }
            },
            status: {
              type: "string",
              enum: ["pending", "approved", "matched", "claimed", "returned", "rejected"]
            },
            owner: { $ref: "#/components/schemas/User" },
            aiTags: { type: "array", items: { type: "string" } },
            rewardAmount: { type: "number", nullable: true },
            createdAt: { type: "string", format: "date-time" }
          }
        },
        Error: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            error: {
              type: "object",
              properties: {
                message: { type: "string" },
                code: { type: "string" }
              }
            }
          }
        },
        AuthResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            data: {
              type: "object",
              properties: {
                accessToken: { type: "string" },
                refreshToken: { type: "string" },
                user: { $ref: "#/components/schemas/User" }
              }
            }
          }
        }
      }
    },
    security: []
  },
  apis: [] // Routes will be documented inline
};

export const specs = swaggerJsdoc(options);
