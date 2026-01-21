require("dotenv").config();
const { Kafka } = require('kafkajs');

const brokers = process.env.KAFKA_BROKERS.split(',');

const kafka = new Kafka({
  clientId: 'employment-updates-producer',
  brokers,
  ssl: process.env.KAFKA_SSL === 'true' || false,
  sasl: process.env.KAFKA_USERNAME
    ? {
        mechanism: process.env.KAFKA_SASL_MECHANISM,
        username: process.env.KAFKA_USERNAME,
        password: process.env.KAFKA_PASSWORD
      }
    : undefined
});

const producer = kafka.producer();
let isConnected = false;

async function sendToKafka(message) {
  if (!isConnected) {
    await producer.connect();
    isConnected = true;
    console.log('Kafka connected');
  }

  await producer.send({
    topic: process.env.KAFKA_TOPIC,
    acks: -1,
    messages: [
      {
        value: JSON.stringify(message)
      }
    ]
  });

  console.log('Message sent to Kafka');
}

module.exports = { sendToKafka };
