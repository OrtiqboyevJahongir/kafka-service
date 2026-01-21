#!/bin/bash

cd /Users/jahongir/Desktop/kafka-local/

# docker rmi kafka-service

docker login nexus.platon.uz -u runner -p 12Runner21

docker buildx create --use

export DOCKER_CLI_BUILDKIT=1

docker build  --platform linux/amd64 -t nexus.platon.uz/smartoffice/smart-office-docker-images/kafka-service:1.0.0 --push .

exit 0
