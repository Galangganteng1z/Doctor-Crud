#!/bin/bash

TAG=$1

if [ -z "$TAG" ]; then
  echo "Usage: ./tag-and-build.sh <tag>"
  exit 1
fi

# Create the tag
git tag $TAG

# Run docker buildx with the tag
sudo docker buildx build --platform linux/amd64 -t clinico-fe:$TAG .

# Tag
docker tag clinico-fe:$TAG  654654351764.dkr.ecr.ap-southeast-1.amazonaws.com/clinico-fe:$TAG

echo 654654351764.dkr.ecr.ap-southeast-1.amazonaws.com/clinico-fe:$TAG

# PUSH 
aws ecr get-login-password --region ap-southeast-1 --profile clinico | docker login --username AWS --password-stdin 654654351764.dkr.ecr.ap-southeast-1.amazonaws.com

docker push 654654351764.dkr.ecr.ap-southeast-1.amazonaws.com/clinico-fe:$TAG


