# This is my OS
FROM node:22-alpine
# This is the folder in my OS
WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4000
CMD ["npm" , "start" ]
