const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
     socket: {
        host: 'redis-10593.c264.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 10593
    }
});

module.exports = redisClient; 