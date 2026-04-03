declare module 'swagger-ui-express' {
  import { Handler } from 'express';
  const setup: (spec: Record<string, any>, options?: any) => Handler;
  const serve: Handler[];
  export { setup, serve };
}

declare module 'swagger-jsdoc' {
  function swaggerJsdoc(options: any): Record<string, any>;
  export default swaggerJsdoc;
}
