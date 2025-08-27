FROM node:14.17.3-alpine AS dev

RUN apk --no-cache add  \
  bash g++ gcc libgcc libstdc++ linux-headers make python mysql-client git
RUN export NODE_OPTIONS="--max-old-space-size=10540"
WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm install -g nodemon db-migrate
RUN npm install --save -g sequelize-cli
RUN apk add bash
RUN ls 
RUN bash migrate.sh
EXPOSE 3301


# FROM node:15.11.0-alpine

# COPY . .

# ENV GENERATE_SOURCEMAP false

# RUN npm install --legacy-peer-deps

# EXPOSE 3301

CMD ["npm", "start"]

# CMD ["./node_modules/.bin/nodemon", "--experimental-modules", "index.mjs"]
