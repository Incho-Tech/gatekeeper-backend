import config from "./config/envConfig";
import connectDb from "./config/dbConfig";
import fastify, { FastifyRequest, FastifyReply } from "fastify";
import cors from "@fastify/cors";
import logger from "./services/logger";

const app = fastify();
const { PORT } = config;

app.register(cors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true
});

app.get('/health', (req: FastifyRequest, res: FastifyReply) => {
    res.status(200).send({
        status: true,
        message: 'Server is healthy'
    });
});

const startServer = async () => {
    try{
        await connectDb();
        const address = await app.listen({ 
            port: PORT || 3000, 
            host: "0.0.0.0" 
        });
        logger.info(`Server is running at ${address}`);
    } catch(error) {
        logger.error('Error starting server:', error);
        process.exit(1);
    };
};

export default startServer;