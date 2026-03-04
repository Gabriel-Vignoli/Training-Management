import "dotenv/config"

import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import Fastify from 'fastify'
import { jsonSchemaTransform, serializerCompiler, validatorCompiler, ZodTypeProvider } from 'fastify-type-provider-zod';
import z from "zod";


const app = Fastify({
  logger: true
})

// Add schema validator and serializer
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

await app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Training Management API',
      description: 'API for training management system',
      version: '1.0.0',
    },
    servers: [
        {
            description: "Local development server",
            url: "http://localhost:3000"
        }
    ],
  },
  transform: jsonSchemaTransform,
});

// this will be the documentation page for our API, it will be available at http://localhost:3000/docs
await app.register(fastifySwaggerUi, {
  routePrefix: '/docs',
});

// Declare a route
app.withTypeProvider<ZodTypeProvider>().route({
  method: 'GET',
  url: '/',
  schema: {
    description: "Hello World",
    tags: ["Hello"],
    response: {
        200: z.object({
            message: z.string()
        })
    }
  },
  handler: () => {
    return {
        message: "Hello World"
    }
  }
});


// Run the server!
try {
  await app.listen({ port: Number(process.env.PORT) || 3000 })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}