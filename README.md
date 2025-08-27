# Osmos backend application

## Instructions 

### Install required modules:

`npm install`


### Running Mysql

Before running the application, it requires first a database. You can lunch a simple mysql container that can be used by
the application:

```bash
docker run --name mysql \
  -e MYSQL_ROOT_PASSWORD= \
  -e MYSQL_USER=osmosis \
  -e MYSQL_PASSWORD=osmosis \
  -e MYSQL_DATABASE=osmosis \
  -e MYSQL_ALLOW_EMPTY_PASSWORD=true \
  -p 3306:3306 \
  mysql
```


### Run the application locally:

```bash
cp .env.example .env
npm start
```

